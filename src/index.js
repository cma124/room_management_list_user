import { Client, Users, Query } from "node-appwrite";

export default async ({ req, res }) => {
  const client = new Client();
  client
    .setEndpoint(process.env.APPWRITE_ENDPOINT)
    .setProject(process.env.APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

  const users = new Users(client);

  try {
    const userList = await users.list();

    return res.json({
      success: true,
      total: userList.total,
      users: userList.users,
      message: `Fetched ${userList.users.length} users.`,
    });
  } catch (error) {
    let statusCode = error.code || 500;
    let errorMessage =
      error.message || "An unknown server error occurred while fetching users.";

    return res.json({ success: false, error: errorMessage }, statusCode);
  }
};
