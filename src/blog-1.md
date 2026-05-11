🧠 ব্লগ পোস্ট ১: কেন any একটি Type Safety Hole এবং কেন unknown বেশি নিরাপদ
📌 ভূমিকা

TypeScript-এর সবচেয়ে বড় সুবিধাগুলোর একটি হলো এর type safety। এটি আমাদের কোডকে আগে থেকেই ভুল থেকে রক্ষা করে।

কিন্তু যখন আমরা any ব্যবহার করি, তখন TypeScript-এর এই নিরাপত্তা ব্যবস্থা সম্পূর্ণভাবে ভেঙে যায়। অন্যদিকে unknown আমাদেরকে নিরাপদভাবে কাজ করতে বাধ্য করে।

সহজভাবে বললে:
👉 any মানে “আমি যেকোনো কিছু হতে দিতে রাজি”
👉 unknown মানে “আগে যাচাই করো, তারপর ব্যবহার করো”

⚠️ any কেন বিপজ্জনক?

any ব্যবহার করলে TypeScript আর কোনো টাইপ চেক করে না।

❌ উদাহরণ (Unsafe any)
let data: any;

data = "Hello";
data.toFixed(); // এখানে compile time error নেই ❌ কিন্তু runtime error হবে

👉 এখানে TypeScript কোনো error দেখায় না, ফলে ভুল কোডও চালিয়ে যায়।

বাংলায়:
any ব্যবহার করলে আমরা TypeScript-এর safety system পুরোপুরি বন্ধ করে দিই।

🔒 কেন unknown নিরাপদ?

unknown ব্যবহার করলে TypeScript আপনাকে বাধ্য করে আগে টাইপ চেক করতে।

✅ উদাহরণ (Safe unknown)
let data: unknown;

data = "Hello";

if (typeof data === "string") {
  console.log(data.toUpperCase()); // Safe ✅
}

👉 আগে যাচাই, তারপর ব্যবহার — এটাই নিরাপদ পদ্ধতি।

বাংলায়:
unknown ব্যবহার করলে আমরা নিশ্চিত হই যে ভুল টাইপে কাজ হচ্ছে না।

🧭 Type Narrowing কী?

Type narrowing মানে হলো বড় বা সাধারণ টাইপকে ধাপে ধাপে নির্দিষ্ট টাইপে রূপান্তর করা।

🔍 উদাহরণ
function printValue(value: unknown) {
  if (typeof value === "number") {
    console.log(value.toFixed(2));
  } 
  else if (typeof value === "string") {
    console.log(value.toUpperCase());
  }
}

👉 এখানে TypeScript বুঝতে পারছে value কখন number, কখন string।

বাংলায়:
Type narrowing মানে হলো “ধীরে ধীরে টাইপ পরিষ্কার করা”।

📌 উপসংহার
❌ any ব্যবহার করলে টাইপ সেফটি নষ্ট হয়
✅ unknown ব্যবহার করলে নিরাপত্তা বজায় থাকে
🔍 Type narrowing আমাদের dynamic data নিরাপদভাবে ব্যবহার করতে সাহায্য করে

