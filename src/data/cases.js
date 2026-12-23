export const cases = {
  "adda-jomuk": {
    code: "https://github.com/princesourov/adda-jomuk/blob/main/live-wall.js",
    bn: {
      category: "আড্ডা ও পার্টি গেম",
      summary: "২–১২ জন বন্ধুর জন্য বাংলা পার্টি গেম ও সবার জন্য লাইভ বিলবোর্ড।",
      description:
        "বন্ধুদের আড্ডাকে আরও জমিয়ে তুলতে Adda Jomuk বানিয়েছি। বাংলা গেমগুলোর পাশাপাশি নাম ও ছবি দিয়ে মজার পোস্টার বানিয়ে সবাই যে বিলবোর্ড দেখতে পায়, সেখানে প্রকাশ ও শেয়ার করা যায়।",
      features: [
        "ট্রুথ অর ডেয়ার, গ্রুপ ভোটিং ও পাঁচ সেকেন্ড চ্যালেঞ্জ",
        "আড্ডার আদালত, জবাব যুদ্ধ ও চাপাবাজের দোকান",
        "ছবিসহ লাইভ বিলবোর্ড, পোস্টার শেয়ার ও সর্বশেষ ছয়টি পোস্টের হল অফ ফেম",
        "অ্যানিমেশন, সাউন্ড এবং মোবাইল-ফ্রেন্ডলি ডিজাইন",
      ],
      tryIt: "একটি গেম বেছে নমুনা প্রশ্ন দেখো। এই প্রিভিউ থেকে লাইভ বিলবোর্ডে পোস্ট হয় না।",
    },
    approach: [
      "The games run in vanilla JavaScript on one shared device. The billboard renders posters with Canvas, uses Firebase anonymous sign-in for posting and listens for Firestore updates in real time. A transaction increments the shared post number and keeps the latest six slots.",
      "গেমগুলো একটি ফোনেই ভ্যানিলা JavaScript দিয়ে চলে। বিলবোর্ডের পোস্টার Canvas-এ আঁকা হয়। পোস্ট করার সময় Firebase-এর অ্যানোনিমাস সাইন-ইন এবং Firestore-এর রিয়েল-টাইম লিসেনার ব্যবহার করেছি। ট্রানজ্যাকশনে পোস্টের নম্বর বাড়ে এবং সর্বশেষ ছয়টি স্লট রাখা হয়।",
    ],
    check: [
      "Try the local prompt preview without sending any data. On the actual website, the live billboard shows newly published posters to connected visitors, and Firebase rules restrict deletion to the post owner.",
      "নমুনা প্রিভিউতে কোনো তথ্য পাঠানো ছাড়াই গেমের প্রশ্ন দেখো। মূল ওয়েবসাইটে নতুন পোস্টার সংযুক্ত দর্শকদের বিলবোর্ডে দেখা যায় এবং Firebase রুলসে শুধু পোস্টের মালিককে মুছে ফেলার অনুমতি দেওয়া হয়েছে।",
    ],
  },
  hisab: {
    code: "https://github.com/princesourov/Amar-Taka/blob/master/app/src/test/java/com/hisab/app/domain/ReportCalculatorTest.kt",
    bn: {
      category: "ব্যক্তিগত হিসাব",
      summary: "নগদ টাকা, মোবাইল ওয়ালেট আর ধারদেনার হিসাব এক জায়গায়।",
      description:
        "ব্যাংক থেকে বিকাশে টাকা নিলে খরচ বাড়ার কথা নয়। তাই Hisab-এ ট্রান্সফার, কেনাকাটা আর ঋণ পরিশোধের হিসাব আলাদা রেখেছি। ইন্টারনেট ছাড়াও হিসাব রাখা যায়।",
      features: [
        "নগদ, ব্যাংক ও মোবাইল ওয়ালেটের আলাদা ব্যালেন্স",
        "বাজেট, সঞ্চয়ের লক্ষ্য ও নিয়মিত লেনদেন",
        "সময় ও ক্যাটাগরি অনুযায়ী রিপোর্ট এবং CSV এক্সপোর্ট",
      ],
      tryIt: "বাসভাড়া যোগ করে ব্যালেন্স আর খরচের পরিবর্তন দেখো।",
    },
    approach: [
      "The report calculator classifies each entry before adding it to a total. It keeps money in integer minor units. A refund reduces spending in its original category.",
      "রিপোর্টে যোগ করার আগে প্রতিটি লেনদেনের ধরন যাচাই করা হয়। অঙ্কগুলো পয়সায় পূর্ণসংখ্যা হিসেবে রাখা হয়। ফেরত পাওয়া টাকা মূল ক্যাটাগরির খরচ কমায়।",
    ],
    check: [
      "One test records income and two transfers between accounts. It checks that income stays unchanged, expenses stay at zero and both transfers are excluded.",
      "একটি টেস্টে একবার আয় আর দুবার ট্রান্সফার করে দেখা হয়, আয় অপরিবর্তিত থাকে কি না এবং দুটো ট্রান্সফার বাদ দিয়ে খরচ শূন্য দেখায় কি না।",
    ],
  },
  nestify: {
    code: "https://github.com/princesourov/Nestify/blob/master/app/src/main/java/com/MSInnovation/nestify/views/dashboard/addOrder/ToolsFragment.kt",
    bn: {
      category: "অর্ডার ব্যবস্থাপনা",
      summary: "হোম ডেকরের দোকানে বিক্রি থেকে ডেলিভারি পর্যন্ত অর্ডারের হিসাব।",
      description:
        "ছোট দোকানের অর্ডার অনেক সময় চ্যাটে আসে। Nestify-তে পণ্য, ডেলিভারি চার্জ আর ক্রেতার তথ্য একসঙ্গে রেখে অর্ডারের অবস্থা দেখা যায়।",
      features: [
        "পণ্যের মূল্য ও ডেলিভারি খরচসহ অর্ডার",
        "অর্ডারের অবস্থা আর ক্রেতার তথ্য",
        "ড্যাশবোর্ডে হিসাব ও বিনিয়োগের তথ্য",
      ],
      tryIt: "আয়নার সংখ্যা বদলে মোট দাম দেখো।",
    },
    approach: [
      "The order form records purchase price, sale price, packaging and delivery separately. A ViewModel tracks the save operation so the screen can react to success or failure.",
      "অর্ডার ফর্মে কেনা দাম, বিক্রয়মূল্য, প্যাকেজিং আর ডেলিভারি আলাদা থাকে। তথ্য সংরক্ষণ সফল হয়েছে কি না তা ViewModel থেকে স্ক্রিনে জানানো হয়।",
    ],
    check: [
      "Try increasing the quantity in the demo. The item cost doubles for two mirrors while the delivery fee is charged once per order.",
      "ডেমোতে দুটি আয়না নিলে পণ্যের দাম দ্বিগুণ হয়। একই অর্ডারে ডেলিভারি চার্জ একবারই যোগ হয়।",
    ],
  },
  blood: {
    code: "https://github.com/princesourov/Blood-Bond-KPI/blob/master/app/src/main/java/com/epikason/bloodbondkpi/views/dashboard/userDashboard/addRequest/AddRequestViewModel.kt",
    bn: {
      category: "ক্যাম্পাস",
      summary: "ক্যাম্পাসে রক্তদাতা খোঁজা আর রক্তের অনুরোধ জানানোর অ্যাপ।",
      description:
        "কলেজের এই প্রজেক্টে শিক্ষার্থীরা রক্তের গ্রুপ ধরে দাতা খুঁজতে পারে। নতুন অনুরোধগুলো সবার জন্য একটি ফিডে দেখা যায়।",
      features: [
        "Firebase দিয়ে রক্তদাতার নিবন্ধন",
        "রক্তের গ্রুপ অনুযায়ী খোঁজ",
        "নতুন অনুরোধ ও আগের পোস্টের তালিকা",
      ],
      tryIt: "রক্তের গ্রুপ বেছে নমুনা তালিকাটি ফিল্টার করো।",
    },
    approach: [
      "I separated searching for a donor from posting a request. The request ViewModel exposes loading, success and error states for the Firebase write.",
      "রক্তদাতা খোঁজা এবং অনুরোধ পোস্ট করার জন্য দুটি আলাদা পথ রেখেছি। Firebase-এ লেখার সময় ViewModel থেকে অপেক্ষা, সফলতা ও ত্রুটির অবস্থা দেখা যায়।",
    ],
    check: [
      "The request form collects the hospital, time and units needed. The demo uses fictional names so visitors can test the group filter without seeing donor records.",
      "অনুরোধের ফর্মে হাসপাতাল, সময় ও প্রয়োজনীয় ইউনিট দেওয়া যায়। ডেমোতে ফিল্টার পরীক্ষা করার জন্য কাল্পনিক নাম ব্যবহার করেছি।",
    ],
  },
  kotha: {
    code: "https://github.com/princesourov/Kotha/blob/master/app/src/main/java/com/sourov/kotha/ChatActivity.kt",
    bn: {
      category: "মেসেজিং",
      summary: "দুজনের মধ্যে সরাসরি চ্যাট করার অ্যাপ।",
      description:
        "Kotha-তে ব্যবহারকারীর তালিকা থেকে সরাসরি ব্যক্তিগত চ্যাটে যাওয়া যায়। দুই পাশের বার্তা এবং সর্বশেষ মেসেজের প্রিভিউ নিয়ে কাজ করেছি।",
      features: [
        "অ্যাকাউন্ট তৈরি ও সাইন ইন",
        "ব্যক্তিগত কথোপকথন ও আগের মেসেজ",
        "নতুন মেসেজের তাৎক্ষণিক আপডেট",
      ],
      tryIt: "একটি উত্তর বেছে নমুনা চ্যাটে পাঠিয়ে দেখো।",
    },
    approach: [
      "The chat screen builds room keys from both user IDs and listens for message changes. The sender and recipient each read their own room.",
      "দুজনের আইডি মিলিয়ে চ্যাট রুমের কী তৈরি হয়। প্রেরক ও প্রাপক নিজ নিজ রুমের বার্তা পড়েন। পরিবর্তন এলেই চ্যাট আপডেট হয়।",
    ],
    check: [
      "Writing to two rooms has a trade-off. If the second write fails, one person can miss the message. A single atomic update to both paths is the next improvement I would make.",
      "দুই রুমে আলাদাভাবে লিখলে দ্বিতীয়বার ত্রুটি হলে একজন বার্তা না-ও পেতে পারেন। পরের ধাপে দুই জায়গায় একসঙ্গে আপডেট করার ব্যবস্থা করব।",
    ],
  },
  tasks: {
    code: "https://github.com/princesourov/Task-Manager-App/blob/master/app/src/main/java/com/epikason/miaapp2501project/db/TaskDao.kt",
    bn: {
      category: "কাজের পরিকল্পনা",
      summary: "ইন্টারনেট ছাড়াই দৈনন্দিন কাজ সাজানোর অ্যাপ।",
      description:
        "ফোন অফলাইনে থাকলেও পরের কাজের সময় দেখা যায়। Room-এ কাজ সংরক্ষণ করে RecyclerView-তে তারিখ অনুযায়ী তালিকা দেখিয়েছি।",
      features: [
        "কাজ তৈরি, সম্পাদনা ও শেষ করার সুবিধা",
        "সময়সীমা অনুযায়ী তালিকা",
        "স্থানীয় স্টোরেজ ও মুছে ফেলার আগে নিশ্চিতকরণ",
      ],
      tryIt: "একটি কাজ শেষ করে অগ্রগতি দেখো।",
    },
    approach: [
      "The Room query groups tasks with due dates ahead of undated tasks, then sorts each deadline from earliest to latest. LiveData supplies the result to the screen.",
      "Room-এর কুয়েরিতে তারিখ থাকা কাজ আগে আসে। এরপর কাছের তারিখ থেকে দূরের তারিখ অনুযায়ী তালিকা সাজে। LiveData থেকে স্ক্রিন ফলাফল পায়।",
    ],
    check: [
      "An undated reminder can stay on the list without pushing a task due today out of view. Open the query below to see the ordering rule.",
      "তারিখবিহীন কাজ তালিকায় থাকে, কিন্তু আজকের কাজের আগে আসে না। নিচে কুয়েরিতে এই নিয়মটি দেখা যাবে।",
    ],
  },
  maiq: {
    code: "https://github.com/princesourov/maiq-store/blob/main/src/pages/CartPage.jsx",
    bn: {
      category: "অনলাইন দোকান",
      summary: "হোম ডেকরের অনলাইন দোকান ও অ্যাডমিন ড্যাশবোর্ড।",
      description:
        "React দিয়ে দোকানের ক্রেতা ও অ্যাডমিনের জন্য আলাদা অংশ বানিয়েছি। ক্রেতারা পছন্দের পণ্য রাখতে পারেন। দোকান থেকে পণ্য আর অর্ডার নিয়ন্ত্রণ করা যায়।",
      features: [
        "সার্চ, ফিল্টার ও পছন্দের তালিকা",
        "কার্ট ও ক্যাশ অন ডেলিভারি",
        "পণ্য, স্টক ও অর্ডার ব্যবস্থাপনা",
      ],
      tryIt: "ব্যাগে নমুনা পণ্য যোগ করে মোট দাম দেখো। এখানে কোনো অর্ডার পাঠানো হয় না।",
    },
    approach: [
      "The cart reads items, quantities and delivery charges from shared React state. The product list and the checkout summary use the same totals.",
      "কার্টে পণ্য, পরিমাণ আর ডেলিভারি চার্জ একই React স্টেট থেকে আসে। পণ্যের তালিকা আর চেকআউট একই হিসাব দেখায়।",
    ],
    check: [
      "Before checkout, a customer can change the quantity or remove a product and see how the subtotal, delivery fee and total fit together.",
      "অর্ডারের আগে ক্রেতা পণ্যের পরিমাণ বদলাতে বা পণ্য বাদ দিতে পারেন। পণ্যের দাম ও ডেলিভারি চার্জ মিলে মোট কত হচ্ছে তাও দেখা যায়।",
    ],
  },
};
