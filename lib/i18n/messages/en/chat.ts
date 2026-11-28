/** English interface text: chat. See ../en.ts for the rules. */
export const chatEn = {
  // Header of the Lil Louis tab and the floating chat
  "chat.header.subtitle": "My Bible Chat",
  "chat.header.chatWith": "Chat with {name}",
  "chat.newChat": "New Chat",
  "chat.newChat.confirm": "Start a new chat? This clears the conversation you have now.",

  // The conversation
  "chat.you": "You",
  // The letter in the reader's avatar circle when we have no photo and they have typed nothing yet.
  "chat.youInitial": "Y",
  "chat.yourPhoto": "Your profile picture",
  "chat.typing": "{name} is typing...",
  "chat.empty": "Ask me a question about your Bible reading.",

  // The composer
  "chat.placeholder.embedded": "Ask a question, share a verse, or talk about what you're studying...",
  "chat.placeholder.floating": "Talk to {name}...",
  "chat.send": "Send",
  "chat.sending": "Sending",
  "chat.sendingButton": "Sending...",
  "chat.voice.start": "Start listening",
  "chat.voice.stop": "Stop listening",
  "chat.aiNote": "Little Louis is an AI and can make mistakes.",

  // AI consent, shown once before the first message
  "chat.consent.title": "Little Louis is an AI helper",
  "chat.consent.body": "It is not a real person and can make mistakes. To reply, your messages are sent to OpenAI and saved to your Bible Buddy account. Please don't share private details like addresses or health information.",
  "chat.consent.privacy": "Privacy Policy",
  "chat.consent.accept": "I understand, start chatting",

  // Errors shown as a reply
  "chat.error.generic": "Sorry, something went wrong. Please try again in a moment.",
  "chat.error.noReply": "Sorry, I did not understand that.",

  // Opening lines. They are SAVED in English (the chat recognises them by
  // that wording) and only SHOWN in the reader's language: see ChatLouis.
  "chat.greeting.1": "How can I help you today?",
  "chat.greeting.2": "What can I do for you today?",
  "chat.greeting.3": "Do you have a question today?",
  "chat.greeting.4": "What do you need help with today?",
  "chat.greeting.5": "How can I guide you today?",
  "chat.greeting.6": "Is there something you want help with today?",
  "chat.greeting.7": "What can I help you with today?",
  "chat.greeting.8": "Do you need help with anything today?",
  "chat.greeting.9": "Is there a question I can help with today?",
  "chat.greeting.10": "What can I help you find today?",

  // The first message from the chosen buddy. The English screen reads these
  // from lib/buddyAvatars.ts (voiceProfile.selectedMessage), which stays the
  // source; the copies here exist so the German has an English key.
  "chat.starter.louis": "Hey, thanks for picking me. I see you're studying {chapterStudy}. Let's keep this simple and steady. Your next step is {nextTask}, and I can help you understand it without overthinking it.",
  "chat.starter.walter": "Well now, thank you for choosing me. I see you're walking through {chapterStudy}. Let us take our time with it. Your next step is {nextTask}, and I will help you listen carefully to what the Lord is showing you.",
  "chat.starter.lindsey": "I'm really glad you picked me. I see you're studying {chapterStudy}. Let's make this feel doable today. Your next step is {nextTask}, and we can connect it to real life together.",
  "chat.starter.steve": "Let's go. Thanks for picking me. I see you're in {chapterStudy}, and your next move is {nextTask}. We are going to keep this clear, focused, and actually doable.",
  "chat.starter.chapterInStudy": "{chapter} in {study}",
  "chat.starter.yourStudy": "your Bible Study",
  "chat.starter.nextChapter": "getting ready for the next chapter",
  "chat.starter.nextTask": "your next Bible Study task",

  // Replies when the reader asks to be taken somewhere ("open John 3")
  "chat.route.dashboard": "Okay.\n\nI’m taking you to the dashboard now.",
  "chat.route.bible": "Okay.\n\nI’m opening the Bible reader now.",
  "chat.route.devotionals": "Okay.\n\nI’m taking you to Plans now.",
  "chat.route.plans": "Okay.\n\nI’m opening Plans now.",
  "chat.route.group": "The group moved — everybody posts in the Feed now.\n\nI’m opening it for you.",
  "chat.route.profile": "Okay.\n\nI’m taking you to your profile now.",
  "chat.route.settings": "Okay.\n\nI’m opening settings now.",
  "chat.route.studyTools": "Okay.\n\nI’m taking you to the study tools now.",
  "chat.route.trivia": "Okay.\n\nI’m opening Bible Trivia now.",
  "chat.route.scrambled": "Scrambled moved into Bible Trivia.\n\nI’m opening that for you now.",
  "chat.route.chapterTrivia": "Okay.\n\nI’m opening {reference} trivia now.",
  "chat.route.chapterScrambled": "Scrambled moved into Bible Trivia.\n\nI’m opening {reference} trivia now.",
  "chat.route.chapterNotes": "Okay.\n\nI’m opening {reference}.\n\nTap Chapter Notes on that page and you’ll be right where you need to be.",
  "chat.route.chapter": "Okay.\n\nI’m opening {reference} now.",
} as const;
