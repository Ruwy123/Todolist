import { getServerSession } from "next-auth";
import { authOption } from "./authOptions";

export const getSessionUser = async () => {
  const session = await getServerSession(authOption);

  if (!session || !session.user) {
    return null;
  }
  return {
    user: session.user,
    userId: session.user.id,
  };
};
