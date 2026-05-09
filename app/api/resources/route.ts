import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { Resource } from "@/models/Resource";
import cloudinary from "@/lib/cloudinary";

export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const semester = searchParams.get("semester");
    
    let query: any = {};
    if (category && category !== "All Resources") {
      query.type = category;
    }
    if (semester && semester !== "All Semesters") {
      query.semester = semester;
    }
    
    const resources = await Resource.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: resources });
  } catch (error: any) {
    console.error("Error fetching resources:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch resources" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    
    const formData = await req.formData();
    const file = formData.get("file") as File;
    const title = formData.get("title") as string;
    const type = formData.get("type") as string;
    const subject = formData.get("subject") as string;
    const semester = formData.get("semester") as string;

    if (!file || !title || !type || !subject || !semester) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Upload to Cloudinary using a Promise-wrapped upload_stream
    const uploadToCloudinary = () => {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            resource_type: "auto",
            folder: "unique-egyan",
            public_id: `${Date.now()}-${file.name.split('.')[0]}`,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        uploadStream.end(buffer);
      });
    };

    const cloudinaryResponse: any = await uploadToCloudinary();
    const fileUrl = cloudinaryResponse.secure_url;
    
    // Format size
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    const sizeStr = parseFloat(sizeInMB) > 0.01 ? `${sizeInMB} MB` : `${(file.size / 1024).toFixed(0)} KB`;

    // Save to DB
    const newResource = await Resource.create({
      title,
      type,
      subject,
      semester,
      fileUrl,
      size: sizeStr,
    });

    return NextResponse.json({ success: true, data: newResource });
  } catch (error: any) {
    console.error("Error saving resource:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to save resource" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Resource ID is required" },
        { status: 400 }
      );
    }

    const resource = await Resource.findById(id);
    if (!resource) {
      return NextResponse.json(
        { success: false, message: "Resource not found" },
        { status: 404 }
      );
    }

    // If it's a Cloudinary file, try to delete it
    if (resource.fileUrl.includes("cloudinary.com")) {
      try {
        // Extract public ID from Cloudinary URL
        // Example: https://res.cloudinary.com/dpoxkgifi/image/upload/v1715286123/unique-egyan/1715286123-MyFile.pdf
        const urlParts = resource.fileUrl.split('/');
        const fileNameWithExtension = urlParts[urlParts.length - 1];
        const publicIdWithoutExtension = fileNameWithExtension.split('.')[0];
        
        // Include the folder in public ID
        const publicId = `unique-egyan/${publicIdWithoutExtension}`;
        
        await cloudinary.uploader.destroy(publicId, { resource_type: "raw" });
        // Also try with image resource type just in case Cloudinary auto-classified it
        await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
      } catch (err) {
        console.error("Error deleting Cloudinary file:", err);
      }
    }

    await Resource.findByIdAndDelete(id);
    
    return NextResponse.json({ success: true, message: "Resource deleted successfully" });
  } catch (error: any) {
    console.error("Error deleting resource:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to delete resource" },
      { status: 500 }
    );
  }
}
