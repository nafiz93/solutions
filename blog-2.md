ব্লগ পোস্ট ২: কীভাবে Pick এবং Omit কোডকে DRY রাখে (TypeScript Utility Types)
📌 ভূমিকা

বড় TypeScript প্রজেক্টে অনেক বড় বড় interface তৈরি হয়। কিন্তু বারবার একই ধরনের interface লিখলে কোডে duplication তৈরি হয়।

এই সমস্যার সমাধান করে TypeScript-এর দুইটি শক্তিশালী utility type:

Pick
Omit

বাংলায়: এগুলো আমাদের কোডকে পরিষ্কার, পুনঃব্যবহারযোগ্য এবং DRY (Don't Repeat Yourself) করে তোলে।

🧱 Master Interface উদাহরণ
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
}

👉 এখন এই interface থেকে বিভিন্ন version দরকার হতে পারে।

✂️ Pick ব্যবহার করে নির্দিষ্ট অংশ নেওয়া

Pick দিয়ে আমরা একটি interface থেকে শুধু দরকারি field বেছে নিতে পারি।

✅ উদাহরণ
type PublicUser = Pick<User, "id" | "name">;

const user: PublicUser = {
  id: 1,
  name: "Rahim"
};

👉 এখানে শুধু id এবং name রাখা হয়েছে।

বাংলায়:
Pick মানে হলো “যেটুকু দরকার শুধু সেটুকুই নেওয়া”

🚫 Omit ব্যবহার করে অংশ বাদ দেওয়া

Omit দিয়ে আমরা কিছু field বাদ দিতে পারি।

✅ উদাহরণ
type SafeUser = Omit<User, "password">;

const user: SafeUser = {
  id: 1,
  name: "Karim",
  email: "karim@mail.com",
  createdAt: new Date()
};

👉 এখানে password বাদ দেওয়া হয়েছে নিরাপত্তার জন্য।

বাংলায়:
Omit মানে হলো “যেটা দরকার নেই সেটা বাদ দেওয়া”

♻️ কীভাবে এটি DRY principle বজায় রাখে?

❌ যদি আমরা utility ব্যবহার না করি:

interface PublicUser {
  id: number;
  name: string;
}

interface SafeUser {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

👉 এখানে একই জিনিস বারবার লেখা হচ্ছে

✅ utility ব্যবহার করলে:
একই interface reuse করা যায়
duplication কমে যায়
maintain করা সহজ হয়
code clean থাকে

বাংলায়:
DRY মানে হলো “একই জিনিস বারবার না লেখা”

📌 উপসংহার
Pick → দরকারি field নির্বাচন করে
Omit → অপ্রয়োজনীয় field বাদ দেয়
দুটোই কোডকে DRY এবং maintainable করে

👉 Best practice: সবসময় একটি master interface থেকে কাজ শুরু করুন