import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function POST(request) {
  try {
    const session = await auth();
    if (!session || !session.user?.id) {
      return Response.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { role, name } = await request.json();
    const userId = session.user.id;

    // Upsert profile
    await sql`
      INSERT INTO profiles (id, role, full_name)
      VALUES (${userId}, ${role}, ${name})
      ON CONFLICT (id) DO UPDATE
      SET role = EXCLUDED.role, full_name = EXCLUDED.full_name
    `;

    return Response.json({ success: true });
  } catch (err) {
    console.error("Onboarding API error", err);
    return Response.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
