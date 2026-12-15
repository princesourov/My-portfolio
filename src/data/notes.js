export const notes = [
  {
    slug: "counting-transfers",
    id: "hisab",
    topic: "Kotlin · Hisab",
    title: ["When moving money looks like spending", "টাকা সরালেই কি খরচ হয়?"],
    intro: [
      "Move ৳500 from a bank to a mobile wallet. Both balances change, but your total money stays the same. A report that counts the withdrawal as an expense gets the whole day wrong.",
      "ব্যাংক থেকে মোবাইল ওয়ালেটে ৫০০ টাকা আনলে দুটো ব্যালেন্স বদলায়। মোট টাকা একই থাকে। ব্যাংক থেকে টাকা বের হওয়াকে খরচ ধরলে পুরো দিনের রিপোর্ট ভুল হবে।",
    ],
    blocks: [
      [
        ["Two questions for each entry", "প্রতিটি লেনদেনের দুটি প্রশ্ন"],
        [
          "Which account changed? And did money enter or leave my finances? A transfer answers the first question twice. The bank loses ৳500 and the wallet gains ৳500. Neither side belongs in income or spending.",
          "কোন অ্যাকাউন্টের ব্যালেন্স বদলেছে? আর আমার মোট টাকা বেড়েছে নাকি কমেছে? ট্রান্সফারে ব্যাংকে ৫০০ টাকা কমে, ওয়ালেটে ৫০০ টাকা বাড়ে। কোনোটাই আয় বা খরচের অংশ নয়।",
        ],
      ],
      [
        ["A test with a round trip", "দুবার টাকা সরিয়ে পরীক্ষা"],
        [
          "In Hisab’s report test I start with 50,000 minor units of income. Then 30,000 move from A to B and 10,000 move back. The assertions check three things. Income is still 50,000, expenses are zero and two transfers were excluded.",
          "Hisab-এর রিপোর্ট টেস্টে শুরুতে আয় ৫০,০০০ পয়সা। A থেকে B-তে ৩০,০০০ পয়সা পাঠাই, তারপর ১০,০০০ পয়সা ফেরত আনি। টেস্টে দেখি আয় ৫০,০০০ পয়সাই আছে, খরচ শূন্য এবং দুটো ট্রান্সফার বাদ পড়েছে।",
        ],
        "assertEquals(50_000L, s.incomeMinor)\nassertEquals(0L, s.expenseMinor)\nassertEquals(2, s.excludedTransfers)",
      ],
      [
        ["Why check the count?", "সংখ্যাটাও কেন পরীক্ষা করি?"],
        [
          "A calculation could count a transfer as both income and expense and still get the net balance right. Checking each total independently catches that mistake. The same principle helps with refunds, which reduce spending in their original category.",
          "একই ট্রান্সফারকে আয় আর খরচ দুদিকেই ধরলে নিট ব্যালেন্স ঠিক দেখাতে পারে। আলাদা করে মোট আয় আর খরচ যাচাই করলে ভুলটা ধরা পড়ে। একইভাবে রিফান্ড এলে মূল ক্যাটাগরির খরচ কমে।",
        ],
      ],
    ],
  },
  {
    slug: "sorting-deadlines",
    id: "tasks",
    topic: "Room · Task Manager",
    title: ["Where should undated tasks go?", "তারিখবিহীন কাজ কোথায় রাখব?"],
    intro: [
      "“Read a book” can wait. “Submit the assignment today” cannot. A planner needs to keep both tasks, but their order matters when you only glance at the first few rows.",
      "বই পড়ার কাজটা কালও করা যাবে। আজকের অ্যাসাইনমেন্ট আজই দিতে হবে। দুটো কাজই তালিকায় দরকার, তবে প্রথম কয়েক লাইনে কোনটা থাকবে সেটা গুরুত্বপূর্ণ।",
    ],
    blocks: [
      [
        ["Sort twice in one query", "এক কুয়েরিতে দুই ধাপে সাজানো"],
        [
          "I use a CASE expression in the Room DAO. It assigns 0 to a task with a deadline and 1 to a task without one. The second sort puts the earliest deadline first within the dated group.",
          "Room-এর DAO-তে CASE দিয়ে তারিখ থাকা কাজকে ০ আর তারিখবিহীন কাজকে ১ দিই। এরপর তারিখ আছে এমন কাজগুলোর মধ্যে সবচেয়ে কাছের তারিখ আগে আসে।",
        ],
        "SELECT * FROM task\nORDER BY CASE WHEN dueDate IS NULL\n              THEN 1 ELSE 0 END,\n         dueDate ASC",
      ],
      [
        ["What the screen receives", "স্ক্রিনে কী আসে"],
        [
          "The DAO returns LiveData containing the sorted list. The screen observes the query and passes its result to the list adapter. Changing a deadline can move a row without a second sorting rule in the UI.",
          "DAO থেকে সাজানো তালিকা LiveData হিসেবে আসে। স্ক্রিন সেটি পর্যবেক্ষণ করে অ্যাডাপ্টারকে দেয়। তারিখ বদলালে নতুন করে UI-তে সাজানোর নিয়ম লিখতে হয় না।",
        ],
      ],
      [
        ["One edge case left", "একই তারিখ হলে"],
        [
          "Two tasks can share a deadline. If their order needs to stay predictable, I would add the task ID as a final sort key. That would also give undated tasks a consistent order.",
          "দুটি কাজের সময় এক হতে পারে। সেগুলোর ক্রম স্থির রাখতে পরের ধাপে আইডি দিয়ে সাজানো যায়। তারিখবিহীন কাজগুলোর ক্রমও তাহলে স্থির থাকবে।",
        ],
      ],
    ],
  },
];
