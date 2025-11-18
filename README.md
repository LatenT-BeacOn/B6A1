Interface and Type in Typescript.

TypeScript হলো JavaScript-এর এক শক্তিশালী সংস্করণ, যা আমাদের কোডে টাইপ (Type) নির্ধারণের সুযোগ দেয়।এতে করে প্রোগ্রামিং আরও নির্ভরযোগ্য হয় এবং কোডের ভুলগুলো run করার আগেই ধরা যায়।

TypeScript-এর দুটি গুরুত্বপূর্ণ ধারণা হলো- Interface and Type Alias. দু’টিই দেখতে প্রায় একরকম মনে হলেও, ব্যবহার ও উদ্দেশ্যের দিক থেকে কিছু পার্থক্য আছে।চলো, এখন বিস্তারিতভাবে জেনে নেওয়া যাক।

1.Interface কী?
Interface ব্যবহার করা হয় কোনো অবজেক্টের structure বা গঠন নির্ধারণ করতে।এটি বলে দেয়, একটি অবজেক্টের মধ্যে কোন কোন প্রপার্টি ও মেথড থাকতে হবে। যেমন ঃ-

interface Student {
  name: string;
  age: number;
  study(): void;
}

const student1: Student = {
  name: "MONI",
  age: 21,
  study() {
    console.log("Let's go.....!!!");
  },
};

student1.study(); 

এখানে Student interface বলে দিচ্ছে যে কেউ যদি Student টাইপ হয়, তার অবশ্যই name, age, এবং study() মেথড থাকতে হবে।
এটি মূলত অবজেক্ট ও ক্লাসের “রুলবুক” হিসেবে কাজ করে।


2.অপরদিকে Type কী?

Type alias বা সংক্ষেপে Type হচ্ছে একটি নির্দিষ্ট টাইপকে নতুন নাম দেওয়া। এটি শুধু object নয়, primitive (যেমন string, number),union (|), intersection (&), tuple, function — সব ক্ষেত্রেই ব্যবহার করা যায়। উদাহরণ:

type Student = {
  name: string;
  age: number;
};

type ID = string | number;

const student2: Student = { name: "MONI", age: 21 };
const id1: ID = 101;
const id2: ID = "JUST-210125";

এখানে Student টাইপ object-এর গঠন, আর ID টাইপ বোঝাচ্ছে — এটি হয় string, নয় number হতে পারে।


Interface বনাম Type :
1.Interface সাধারণত অবজেক্ট বা ক্লাসের জন্য ব্যবহার করা হয়।Type আরও সাধারণভাবে, সব ধরনের ডেটা টাইপের জন্য ব্যবহার করা যায়।(example on above)
2.Interface - extends ব্যবহার করে নতুন interface তৈরি করে,  Type- & (intersection) ব্যবহার করে টাইপ একত্রিত করে.
3.একই নামের interface বারবার ঘোষণা করা যায়, একই নামের type আবার ঘোষণা করা যায় না.

