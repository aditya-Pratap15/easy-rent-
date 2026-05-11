import dbConnect from "@/app/api/utils/mongodb";
import Equipment from "@/app/api/models/Equipment";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  try {
    await dbConnect();

    let query = { status: "available" };

    if (category && category !== "All") {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const items = await Equipment.find(query).sort({ created_at: -1 });
    
    // Map _id to id for frontend compatibility if needed
    const formattedItems = items.map(item => ({
      ...item.toObject(),
      id: item._id.toString()
    }));

    return Response.json({ items: formattedItems });
  } catch (err) {
    console.error("GET /api/equipment error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
