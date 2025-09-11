export type ThreadCategory = "THREAD" | "QNA" | "AD";

export type User = {
  id: number;
  userName: string;
  password: string;
  isModerator: boolean;
};

export type ThreadTag = {
  id: number;
  name: string;
};

export type Thread = {
  id: number;
  title: string;
  category: ThreadCategory;
  creationDate: string;
  description: string;
  creator: User;
  locked?: boolean;   // NEW: for thread locking
  tags: ThreadTag[];  // NEW: for tagging
};

export type QNAThread = Thread & {
  category: "QNA";
  isAnswered: boolean;
  commentAnswerId?: number;  // NEW: accepted answer
};

export type Advertisement = Thread & {
  category: "AD";
  link: string;
};

export type AdvertisementClickthrough = {
  advertisement: number;
  user?: number;
};

export type Comment = {
  id: number;
  thread: number;
  content: string;
  creator: User;
  isAnswer?: boolean;         // NEW: mark as accepted answer
  parentCommentId?: number;   // NEW: for nested comments
};
