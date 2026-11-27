export const formatRelativeTime = (dateString: string): string => {
  const now = new Date();
  const postDate = new Date(dateString);
  const diffInSeconds = Math.floor((now.getTime() - postDate.getTime()) / 1000);

  if (diffInSeconds < 60) return "şimdi";

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}dk önce`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}sa önce`;

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}g önce`;

  return postDate.toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "short",
  });
};

export const formatJoinDate = (dateString?: string) => {
  if (!dateString) return "Yeni Üye";
  return new Date(dateString).toLocaleDateString("tr-TR", {
    month: "long",
    year: "numeric",
  });
};
