export const WHATSAPP_CATEGORIES = [
  {
    id: 'getting-started',
    number: 1,
    hinglish: {
      title: '1. Shuruat karna',
      desc: 'App install karna, OTP, profile photo aur naye phone par chats wapas lana.',
    },
    en: {
      title: '1. Getting started',
      desc: 'Installing WhatsApp, OTP verification, profile setup, and backups.',
    },
  },
  {
    id: 'finding-managing-chats',
    number: 2,
    hinglish: {
      title: '2. Chats dhundhna aur sambhalna',
      desc: 'Kisi ki chat dhundhna, naya number save karna, archive aur group chats.',
    },
    en: {
      title: '2. Finding and managing chats',
      desc: 'Searching chats, starting new chats, tabs, archiving, and group controls.',
    },
  },
  {
    id: 'typing-keyboard',
    number: 3,
    hinglish: {
      title: '3. Typing aur keyboard',
      desc: 'Chhote keys, Hindi-English keyboard badalna, autocorrect aur voice typing.',
    },
    en: {
      title: '3. Typing and keyboard',
      desc: 'Small keys, switching languages, autocorrect, and keyboard mic typing.',
    },
  },
  {
    id: 'voice-notes',
    number: 4,
    hinglish: {
      title: '4. Voice notes',
      desc: 'Mic dabakar rakhna, cancel/lock karna, speaker aur replay controls.',
    },
    en: {
      title: '4. Voice notes',
      desc: 'Holding vs tapping mic, cancel or lock, speaker volume, and playback.',
    },
  },
  {
    id: 'calls-video-calls',
    number: 5,
    hinglish: {
      title: '5. Voice aur Video Calls',
      desc: 'Call uthana, silent mode, camera flip, mute aur network ki dikkat.',
    },
    en: {
      title: '5. Calls and video calls',
      desc: 'Voice vs video buttons, locked-screen answering, camera flip, and mute.',
    },
  },
  {
    id: 'photos-videos-files',
    number: 6,
    hinglish: {
      title: '6. Photos, videos aur files',
      desc: 'Gallery se photo bhejna, PDF kholna, storage full aur auto-download rokna.',
    },
    en: {
      title: '6. Photos, videos, and files',
      desc: 'Attaching from gallery or camera, saving photos, PDFs, and storage.',
    },
  },
  {
    id: 'forwarded-misinformation',
    number: 7,
    hinglish: {
      title: '7. Forward messages aur galat khabrein',
      desc: 'Sach aur jhooth ki pehchan, chain messages aur "Forwarded many times" label.',
    },
    en: {
      title: '7. Forwarded messages and misinformation',
      desc: 'Spotting rumors, chain messages, fake official alerts, and forward labels.',
    },
  },
  {
    id: 'scams-safety',
    number: 8,
    hinglish: {
      title: '8. Scams aur suraksha',
      desc: 'Fake lottery/KYC/bill messages, OTP fraud, block aur report karna.',
    },
    en: {
      title: '8. Scams and safety',
      desc: 'Fake KYC/bill scams, impersonation, OTP traps, and blocking numbers.',
    },
  },
  {
    id: 'privacy-settings',
    number: 9,
    hinglish: {
      title: '9. Privacy aur settings',
      desc: 'Profile photo, last seen chhupana, unknown groups aur two-step verification.',
    },
    en: {
      title: '9. Privacy and settings',
      desc: 'Controlling visibility, group invites, location sharing, and 2-step PIN.',
    },
  },
  {
    id: 'notifications-phone',
    number: 10,
    hinglish: {
      title: '10. Notifications aur phone ki dikkat',
      desc: 'Message alert na aana, battery saver, storage, app update aur data.',
    },
    en: {
      title: '10. Notifications and phone problems',
      desc: 'Missing alerts, sound settings, battery saver, updates, and mobile data.',
    },
  },
  {
    id: 'understanding-interface',
    number: 11,
    hinglish: {
      title: '11. Icons aur screen ko samajhna',
      desc: 'Three-dot menu, blue ticks, back jana, emoji/stickers aur naye updates.',
    },
    en: {
      title: '11. Understanding the interface',
      desc: 'Unlabeled icons, three-dot menus, ticks, going back, and UI updates.',
    },
  },
  {
    id: 'emotional-behavioural',
    number: 12,
    hinglish: {
      title: '12. Hichkichahat aur man ki baatein',
      desc: 'Galti ka darr, family se poochne mein jhijhak aur akele seekhne ka bharosa.',
    },
    en: {
      title: '12. Emotional and behavioural issues',
      desc: 'Fear of breaking things, hesitation asking family, and building confidence.',
    },
  },
  {
    id: 'practical-physical',
    number: 13,
    hinglish: {
      title: '13. Aankh, haath, sunne aur phone ki dikkat',
      desc: 'Chhote akshar, haath kaampna, awaaz kam sunai dena aur purana phone.',
    },
    en: {
      title: '13. Practical and physical barriers',
      desc: 'Small text, shaky hands, hearing issues, slow phones, and language help.',
    },
  },
];

function makeGuide(id, categoryId, enTitle, hiTitle, enSummary, hiSummary, enSteps, hiSteps, enTip, hiTip, keywords) {
  return {
    id,
    topicId: 'whatsapp',
    categoryId,
    featured: false,
    thumbnailType: 'whatsapp',
    duration: '1-2 min',
    keywords: ['whatsapp', ...keywords],
    hinglish: {
      question: hiTitle,
      summary: hiSummary,
      steps: hiSteps,
      tip: hiTip,
    },
    en: {
      question: enTitle,
      summary: enSummary,
      steps: enSteps,
      tip: enTip,
    },
  };
}

export const WHATSAPP_GUIDES = [
  // 1. Getting started
  makeGuide(
    'wa-gs-install-otp',
    'getting-started',
    'Installing WhatsApp, verifying the number (OTP), and entering the code in time',
    'WhatsApp install karna, number verify (OTP) karna aur samay par code daalna',
    'Step-by-step guide to install WhatsApp safely and complete SMS OTP verification.',
    'WhatsApp download karne aur bina galti ke 6-digit OTP daalne ka aasaan tareeka.',
    [
      'Open Google Play Store (Android) or App Store (iPhone) on your phone, tap the top Search bar, type "WhatsApp Messenger", and tap Search.',
      'Tap the green "Install" (or "Get") button. Once finished, tap "Open", then tap "Agree and continue" at the bottom.',
      'Select India (+91), type your 10-digit mobile number carefully, tap "Next", and tap "OK" / "Yes" to confirm the number is right.',
      'Wait for the 6-digit OTP SMS to arrive — most phones fill it automatically; otherwise open your Messages app, read the 6 digits, come back, and type them in before the timer ends.',
    ],
    [
      'Phone par Play Store (Android) ya App Store (iPhone) kholein, upar Search bar par tap karke "WhatsApp Messenger" likhein aur Search dabayein.',
      'Hara "Install" button dabayein. Download poora hone par "Open" dabayein aur neeche "Agree and continue" par tap karein.',
      'India (+91) check karke apna 10-digit mobile number dhyan se daalein, "Next" dabayein, fir confirm box mein "OK / Yes" tap karein.',
      'SMS se aane wale 6-digit OTP ka intezaar karein — kai baar phone khud code bhar leta hai; warna Messages app mein jakar 6 ank dekhein aur wapas aakar jaldi type karein.',
    ],
    'If the OTP expires, wait 60 seconds and tap "Resend SMS" instead of guessing numbers.',
    'Agar OTP ka samay nikal jaye, to ghabrayein nahi — 1 minute baad "Resend SMS" dabayein.',
    ['install', 'otp', 'verify', 'code', 'setup']
  ),
  makeGuide(
    'wa-gs-number-contact-profile',
    'getting-started',
    'Not knowing the difference between a phone number, a contact, and a profile',
    'Phone number, contact aur WhatsApp profile ke beech antar samajhna',
    'Clear explanation of how your SIM number, saved contacts, and WhatsApp profile work together.',
    'Phone number, contact list aur WhatsApp profile kaise alag hote hain — bilkul saaf samajh.',
    [
      'Phone number: This is your SIM number (for example, 98XXXXXXXX) given by your mobile company.',
      'Contact: When you save a person’s name and number in your phone’s Contacts app, they become a saved contact.',
      'WhatsApp Profile: This is the photo and name you set inside WhatsApp that other people see when you chat.',
    ],
    [
      'Phone number: Ye aapki SIM ka 10-digit number hota hai.',
      'Contact: Jab aap kisi ka naam aur number phone ki Contacts list mein save karte hain, to wo contact banta hai.',
      'WhatsApp Profile: Ye aapki photo aur naam hota hai jo WhatsApp ke andar dikhta hai.',
    ],
    'Saving someone in your phone Contacts automatically makes them appear in your WhatsApp list.',
    'Kisi ka number phone ke Contacts mein save karne par hi wo WhatsApp par naam ke saath dikhta hai.',
    ['number', 'contact', 'profile', 'difference']
  ),
  makeGuide(
    'wa-gs-profile-photo-name',
    'getting-started',
    'Setting up a profile photo and name',
    'Apni WhatsApp profile photo aur naam set karna',
    'Add or change your display name and profile picture in 4 quick taps.',
    'WhatsApp par apni photo aur naam lagane ke 4 aasaan steps.',
    [
      'Open WhatsApp and on the main Chats screen, tap the three vertical dots (⋮) in the top-right corner (or tap "Settings" at the bottom-right on iPhone), then tap "Settings".',
      'At the very top of the Settings screen, tap your current name or the round profile photo circle.',
      'Tap the small green Camera icon on the photo circle, choose "Gallery" (to pick an existing photo) or "Camera" (to take a selfie), adjust the circle, and tap "Done".',
      'Next to "Name", tap the small Pencil (✎) icon, delete the old text with Backspace, type the name you want family and friends to see, and tap "Save".',
    ],
    [
      'WhatsApp kholein aur Chats screen par sabse upar daayein kone mein 3 dots (⋮) par tap karein, fir khulne wale menu mein sabse neeche "Settings" par tap karein (iPhone mein neeche kone mein Settings hota hai).',
      'Settings khulne par sabse upar apne naam ya gol photo wale circle par tap karein.',
      'Gol photo ke paas bane chhote hare Camera icon par tap karein, "Gallery" se apni photo chunein (ya "Camera" se nayi khinchein), aur neeche "Done" dabayein.',
      'Apne naam ke bagal mein bane Pencil (✎) icon par tap karein, keyboard se apna naam type karein aur "Save" dabayein.',
    ],
    'Choose a clear, bright photo so family members recognize your chat immediately.',
    'Saaf aur muskuraati hui photo lagayein taaki parivaar aur dost aapko turant pehchan lein.',
    ['profile', 'photo', 'name', 'dp', 'picture']
  ),
  makeGuide(
    'wa-gs-backup-restore',
    'getting-started',
    'Changing phones and losing chats (backup and restore)',
    'Phone badalne par purani chats kho jana (Backup aur Restore)',
    'How to back up your chats on your old phone before switching to a new phone.',
    'Naya phone lene se pehle purani chats ko surakshit save (Backup) karne ka tareeka.',
    [
      'On your old phone, open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Chats" > scroll down and tap "Chat backup".',
      'Under "Google Account" (Android) or iCloud (iPhone), make sure your email ID is selected, then tap the green "Back up" button.',
      'Keep your phone connected to home Wi-Fi and wait patiently until the progress bar finishes at 100% (do not close the screen early).',
      'On your new phone, sign in with that same Google/iCloud account first, install WhatsApp with the same mobile number, and when it says "Backup found", tap "Restore".',
    ],
    [
      'Purane phone mein WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Chats" par tap karein, fir neeche scroll karke "Chat backup" kholein.',
      'Check karein ki "Google Account" (Android) ya iCloud (iPhone) mein aapki ID judi hai, fir upar hare rang ke "Back up" button par tap karein.',
      'Phone ko ghar ke Wi-Fi se jode rakhein aur jab tak 100% poora na ho screen band na karein.',
      'Naye phone mein pehle wahi Google/iCloud account login karein, fir usi SIM number se WhatsApp chalu karein aur "Backup found" dikhne par "Restore" dabayein.',
    ],
    'Always back up on your old phone before wiping or giving it away.',
    'Purana phone reset karne ya dene se pehle hamesha backup poora kar lein.',
    ['backup', 'restore', 'new phone', 'lost chats', 'changing phone']
  ),
  makeGuide(
    'wa-gs-find-app-icon',
    'getting-started',
    'Forgetting how to open the app or finding the icon among many apps',
    'Bheed mein WhatsApp app icon dhundhne mein dikkat ya kholna bhool jana',
    'Place the green WhatsApp icon right on your phone’s first Home Screen.',
    'WhatsApp ko seedha phone ki pehli screen par rakhna taaki turant mil jaye.',
    [
      'Look for the green square/circle icon with a white telephone inside — that is WhatsApp.',
      'If it is hidden inside your apps list, press and hold the icon for 2 seconds and drag it onto your main Home Screen.',
      'Place it in the bottom row or top corner where you always see it.',
    ],
    [
      'Hara (green) icon jisme safed telephone bana hota hai, wahi WhatsApp hai.',
      'Agar wo bahut saare apps ke beech chhupa hai, to us par 2 second ungli dabakar rakhein aur pehli screen par le aayein.',
      'Ise neeche wali line mein rakh dein taaki har baar aasaani se dikhe.',
    ],
    'You can also ask a family member once to place WhatsApp on your very first screen.',
    'Ek baar family se kehkar WhatsApp ko sabse pehli screen par set karwa lein.',
    ['icon', 'open', 'find app', 'home screen']
  ),

  // 2. Finding and managing chats
  makeGuide(
    'wa-chat-search-person',
    'finding-managing-chats',
    "Finding a specific person's chat (scrolling vs. search)",
    'Kisi khaas vyakti ki chat dhundhna (scroll karne ke bajay Search use karna)',
    'Use the top magnifying glass to find any person in 2 seconds.',
    'Lambi list mein dhundhne ke bajay Search se 2 second mein kisi ki chat kholna.',
    [
      'Open WhatsApp and stay on the main "Chats" screen.',
      'Tap the grey Search bar ("Ask Meta AI or Search") at the top of the screen (or tap the magnifying glass icon at top-right).',
      'When the keyboard opens, type the first 3–4 letters of the person’s name (for example, "Rame" or "Beta").',
      'Tap their name in the matching list that appears below — their full chat opens right away.',
    ],
    [
      'WhatsApp kholein aur "Chats" wali mukhya screen par rahein.',
      'Sabse upar bane Search box ("Ask Meta AI or Search") par tap karein (ya upar magnifying glass icon dabayein).',
      'Keyboard khulne par us vyakti ke naam ke shuruati 3–4 akshar likhein (jaise "Rame" ya "Sunita").',
      'Neeche dikhne wali list mein unke naam par tap karein — unki chat turant khul jayegi.',
    ],
    'Searching is much faster than scrolling down through dozens of groups.',
    'Neeche scroll karne se behtar hai upar Search mein naam likhna — bahut jaldi milta hai.',
    ['search', 'find chat', 'scroll', 'person']
  ),
  makeGuide(
    'wa-chat-new-save-contact',
    'finding-managing-chats',
    'Not knowing how to start a new chat or save a contact',
    'Nayi chat shuru karna ya naya contact save karna nahi aana',
    'Save a new phone number and message them on WhatsApp.',
    'Kisi naye vyakti ka number save karke unhe pehla WhatsApp message bhejna.',
    [
      'First open your phone’s "Contacts" or "Phone" app, tap "+", type their name and 10-digit mobile number, and tap "Save".',
      'Now open WhatsApp and tap the green Message (+) button in the bottom-right corner (Android) or the top-right Pencil icon (iPhone).',
      'Tap the Search icon at the top, type the name you just saved, and tap their name to open a fresh chat.',
    ],
    [
      'Pehle phone ka "Contacts" (ya Phone) app kholein, "+" par tap karke vyakti ka naam aur 10-digit number likhein, aur upar/neeche "Save" dabayein.',
      'Ab WhatsApp kholein aur neeche daayein kone mein bane hare Message (+) button (ya iPhone mein upar Pencil icon) par tap karein.',
      'Upar Search mein wahi naam likhein, naam par tap karein aur apna pehla message bhejein.',
    ],
    'If they don’t appear right away, tap the three dots in the new-chat screen and select "Refresh".',
    'Agar naya naam turant na dikhe, to upar 3 dots dabakar "Refresh" karein.',
    ['new chat', 'save contact', 'add number']
  ),
  makeGuide(
    'wa-chat-tabs-confusion',
    'finding-managing-chats',
    'Confusing chats, groups, status, and calls tabs',
    'Chats, Groups, Status/Updates aur Calls tabs mein uljhan hona',
    'Simple breakdown of what each tab in WhatsApp does.',
    'WhatsApp ke neeche ya upar dikhne wale sabhi tabs ka aasaan matlab.',
    [
      'Chats: Shows all your 1-to-1 and group conversations.',
      'Updates (Status): Shows temporary 24-hour photos and short updates shared by contacts.',
      'Communities: Groups related neighborhood or family groups together.',
      'Calls: Shows a list of your recent WhatsApp voice and video calls.',
    ],
    [
      'Chats: Yahan aapke sabhi personal aur group messages dikhte hain.',
      'Updates (Status): Yahan doston aur parivaar ki 24 ghante wali photos/videos dikhti hain.',
      'Communities: Kayi saare jude hue groups ki jagah.',
      'Calls: Yahan aapki purani voice aur video calls ki list hoti hai.',
    ],
    '90% of the time, you only need the "Chats" tab!',
    'Zyaadatar kaam sirf "Chats" tab mein hi hota hai — agar kho jayein to "Chats" par tap karein.',
    ['tabs', 'chats', 'status', 'updates', 'calls', 'groups']
  ),
  makeGuide(
    'wa-chat-archived-deleted',
    'finding-managing-chats',
    "Accidentally archiving or deleting a chat and thinking it's gone",
    'Galti se chat Archive ya Delete ho jana aur lagna ki gayab ho gayi',
    'How to bring back an archived chat and check backups for deleted chats.',
    'Archive hui chat ko wapas lana aur delete hone par kya karein.',
    [
      'If a chat is missing, look at the very top of your Chats list (just below the filter pills, or scroll to the very bottom on some phones) and tap "Archived".',
      'Inside Archived, press and hold the chat you want back for 2 seconds until a green tick appears on it, then tap the Unarchive icon (small box with an upward arrow ↑) in the top bar.',
      'If you actually deleted a chat, it cannot be unarchived — it can only come back by uninstalling/reinstalling and tapping "Restore" from a previous backup (Settings > Chats > Chat backup).',
    ],
    [
      'Agar koi chat gayab lage, to Chats list mein sabse upar (filter buttons ke bilkul neeche) likhe "Archived" par tap karein.',
      'Archived ke andar us chat par 2 second ungli dabakar rakhein, fir sabse upar dikhne wale Unarchive icon (upar teer ↑ wale box) par tap karein — chat wapas bahar aa jayegi.',
      'Agar chat galti se Delete hi ho gayi ho, to wo sirf pichhle Chat backup (Settings > Chats > Chat backup) se hi wapas aa sakti hai.',
    ],
    'Swipe carefully when scrolling so chats do not get archived by mistake.',
    'Scroll karte samay ungli upar-neeche chalayein, daayein-baayein slide na karein.',
    ['archive', 'archived', 'delete', 'missing chat', 'gone']
  ),
  makeGuide(
    'wa-chat-mute-leave-groups',
    'finding-managing-chats',
    'Too many group chats, with no idea how to mute or leave them',
    'Bahut saare group chats se pareshan hona — Mute ya Exit kaise karein',
    'Silence noisy groups without leaving, or exit groups politely.',
    'Shor machane wale groups ko chup (Mute) karna ya group chhodna.',
    [
      'To silence a noisy group: open the group chat, tap the group name at the top bar, tap "Notifications", turn ON "Mute notifications", and choose "Always".',
      'Once muted, your phone stops buzzing for that group, and you can read its messages whenever you feel like it.',
      'To leave a group completely: open the group chat, tap the group name at the top, scroll all the way to the bottom, tap red "Exit group", and confirm "Exit".',
    ],
    [
      'Group ki awaaz band karne ke liye: us group ko kholein, sabse upar group ke naam par tap karein > "Notifications" kholein > "Mute notifications" ON karke "Always" chunein.',
      'Mute karne par phone baar-baar nahi bajega, par jab aap WhatsApp kholenge to messages aaram se padh sakte hain.',
      'Group hamesha ke liye chhodne ke liye: upar group ke naam par tap karein, bilkul neeche scroll karein, laal rang ke "Exit group" par tap karein aur fir "Exit" dabayein.',
    ],
    'Muting a group is private — nobody in the group is notified when you mute it.',
    'Group Mute karne par kisi ko pata nahi chalta — ye bilkul private rehta hai.',
    ['mute', 'leave group', 'exit group', 'too many groups', 'noisy']
  ),
  makeGuide(
    'wa-chat-strangers-groups',
    'finding-managing-chats',
    'Being added to groups by strangers',
    'Anjaan logon dwara bina pooche groups mein joda jana',
    'Stop unknown people from adding you to random WhatsApp groups.',
    'Anjaan logon ko aapko kisi bhi group mein jodne se rokne ki setting.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Privacy" > scroll down and tap "Groups".',
      'Under "Who can add me to groups", change the selection from "Everyone" to "My contacts" and tap "Done" (or the checkmark).',
      'If you were already added to a strange group, open it, tap the group name at the top, scroll to the bottom, and tap "Exit group" (or "Report group").',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Privacy" par tap karein, fir neeche scroll karke "Groups" kholein.',
      '"Who can add me to groups" mein "Everyone" hata kar "My contacts" par tap karein aur neeche "Done" (ya ✓) dabayein.',
      'Agar aap pehle se kisi anjaan group mein hain, to group ke naam par tap karke sabse neeche "Exit group" ya "Report group" dabayein.',
    ],
    'Selecting "My contacts" lets only people saved in your phone add you directly.',
    '"My contacts" chunne ke baad sirf aapke jaane-pehchane log hi aapko group mein jod payenge.',
    ['strangers', 'unknown group', 'added to group', 'privacy']
  ),

  // 3. Typing and keyboard
  makeGuide(
    'wa-type-small-keys',
    'typing-keyboard',
    'Small keys and frequent typos',
    'Keyboard ke chhote buttons aur baar-baar typing ki galtiyan',
    'Make keyboard keys taller and easier to tap without typos.',
    'Keyboard ke aksharon aur buttons ko bada aur aasaan banana.',
    [
      'Open any chat in WhatsApp and tap inside the white/dark "Message" box at the bottom so the keyboard pops up.',
      'Look at the top strip of the keyboard (just above the numbers/letters) and tap the small Gear (⚙ Settings) icon, then tap "Preferences" > "Keyboard height".',
      'Tap "Tall" or "Extra tall", then press Back to return to your chat — every key is now noticeably bigger and easier to tap.',
    ],
    [
      'WhatsApp mein kisi ki chat kholkar neeche "Message" box par tap karein taaki keyboard khul jaye.',
      'Keyboard ke upar wali patti mein bane Settings (gear ⚙) icon par tap karein, fir "Preferences" > "Keyboard height" kholein.',
      '"Tall" ya "Extra tall" chunein aur Back dabayein — ab keyboard ke sabhi buttons bade aur saaf dikhenge.',
    ],
    'Take your time and tap slowly with one finger, or turn your phone sideways for a wider keyboard.',
    'Aaram se ek ungli se type karein, ya keyboard par Mic button se bolkar likhwa lein.',
    ['small keys', 'typos', 'keyboard', 'typing', 'big keyboard']
  ),
  makeGuide(
    'wa-type-hindi-english',
    'typing-keyboard',
    'Switching between Hindi and English keyboards',
    'Hindi aur English keyboard ke beech badalna',
    'Add Hindi typing and switch between English and Hindi in one tap.',
    'Ek button dabakar English aur Hindi keyboard ke beech badalna.',
    [
      'Open your keyboard inside any WhatsApp chat, tap the Gear (⚙ Settings) icon on the keyboard top strip, and tap "Languages".',
      'Tap the blue "Add keyboard" button at the bottom, search/scroll for "Hindi", choose either Hinglish ("ABC -> हिंदी") or Devanagari, and tap "Done".',
      'Now while typing, tap the small Globe (🌐) icon or press and HOLD the Spacebar ("English(India)") for 1 second to switch between English and Hindi anytime.',
    ],
    [
      'Chat mein keyboard kholein, keyboard ke upar bane Gear (⚙ Settings) icon par tap karein aur "Languages" kholein.',
      'Neeche "Add keyboard" par tap karein, list mein "Hindi" dhoondh kar chunein (aap "ABC -> हिंदी" ya "Devanagari" le sakte hain) aur "Done" dabayein.',
      'Ab type karte samay chhote Globe (🌐) icon par tap karein ya Spacebar ("English(India)") ko 1 second dabakar rakhein — bhasha turant badal jayegi.',
    ],
    'With "ABC -> हिंदी", typing "namaste" in English letters automatically turns into "नमस्ते"!',
    '"ABC -> हिंदी" chalu karne par aap English mein "namaste" likhenge aur wo "नमस्ते" ban jayega!',
    ['hindi', 'english', 'keyboard', 'language', 'switch']
  ),
  makeGuide(
    'wa-type-autocorrect',
    'typing-keyboard',
    'Autocorrect changing words',
    'Autocorrect ka aapke likhe shabdon ko apne aap badal dena',
    'Turn off aggressive autocorrect so your Hinglish or Hindi words stay as typed.',
    'Keyboard apne aap shabd na badle, iske liye Autocorrect band karna.',
    [
      'Open the keyboard in any WhatsApp chat and tap the Gear (⚙ Settings) icon on the keyboard bar.',
      'Scroll slightly if needed and tap "Text correction".',
      'Find "Auto-correction" and tap its toggle switch so it turns OFF (grey) — now your Hinglish words and family names will stay exactly as you typed them.',
    ],
    [
      'Chat mein keyboard kholkar uske upar bane Gear (⚙ Settings) icon par tap karein.',
      'Khulne wale menu mein "Text correction" option par tap karein.',
      '"Auto-correction" ke saamne wale switch ko tap karke OFF (band) kar dein — ab keyboard aapke naam ya Hinglish shabd apne aap nahi badlega.',
    ],
    'Keep "Show suggestion strip" ON so you can still tap suggested words only when you want them.',
    'Agar upar suggestion dikhe, to sirf pasand aane par hi us par tap karein.',
    ['autocorrect', 'wrong word', 'changing words', 'keyboard']
  ),
  makeGuide(
    'wa-type-voice-typing',
    'typing-keyboard',
    'Not knowing about voice typing (mic on keyboard)',
    'Keyboard par bolkar likhne (Voice typing Mic) ke baare mein na pata hona',
    'Use the keyboard’s built-in mic to turn your spoken words into written text.',
    'Chhote keys dabane ke bajay keyboard ke Mic se bolkar message type karwana.',
    [
      'Open any chat in WhatsApp and tap inside the "Message" input box at the bottom so the on-screen keyboard appears.',
      'Look at the top-right corner of the keyboard bar (just above the letter keys — NOT the green WhatsApp mic beside the box) and tap the small dark Microphone icon once.',
      'When it says "Speak now", speak clearly and slowly. Your spoken words appear as typed text inside the Message box — read and check them, then tap the green Send arrow (➤).',
    ],
    [
      'WhatsApp chat kholkar neeche "Message" likhne wale box par tap karein taaki keyboard khul jaye.',
      'Keyboard ke upar daayein kone mein chhota Mic icon dekhein (WhatsApp wala hara mic nahi, keyboard ke aksharon ke upar wala Mic) aur us par ek baar tap karein.',
      '"Speak now" dikhne par saaf aur dheere bolein — aapki baat message box mein likhi jayegi! Ek baar padhkar check karein aur fir hara Send button (➤) dabayein.',
    ],
    'Keyboard voice typing writes text you can edit, unlike WhatsApp voice notes.',
    'Isse message likhkar jaata hai, isliye aap bhejne se pehle padh aur sudhar sakte hain.',
    ['voice typing', 'keyboard mic', 'dictate', 'type']
  ),
  makeGuide(
    'wa-type-half-written',
    'typing-keyboard',
    'Accidentally sending half-written messages',
    'Galti se aadha likha message bhej dena',
    'Keep your thumb away from the green Send button until you finish checking your message.',
    'Poora likhne se pehle Send button dabne se bachna aur galti sudharna.',
    [
      'While typing, the green Send arrow sits on the right side just above the keyboard — rest your thumb slightly toward the middle so you do not tap Send before finishing.',
      'If a half-written message goes out by mistake, press and HOLD your finger on that sent message bubble for 2 seconds until the top bar changes.',
      'To EDIT (within 15 minutes): tap the 3 dots (⋮) in the top-right corner, tap "Edit", fix your message, and tap the green checkmark (✓). To DELETE instead: tap the Trash bin (Delete) icon directly on the top bar and tap "Delete for everyone".',
    ],
    [
      'Type karte samay Send wala teer keyboard ke bilkul upar daayein kone mein hota hai — isliye apna angootha thoda beech mein rakhein taaki poora likhne se pehle Send na dab jaye.',
      'Agar aadha message galti se chala jaye, to us bheje hue message par 2 second ungli dabakar rakhein jab tak upar naye icons na aa jayein.',
      'Message SUDHARNE (Edit) ke liye: sabse upar daayein kone mein 3 dots (⋮) par tap karein, fir khulne wale "Edit" option par tap karein, apna message poora likhein aur hara Tick (✓) dabayein (ye 15 minute ke andar ho sakta hai). Agar message MITANA (Delete) ho: to upar bane Delete (koodadaan 🗑️) button par tap karein aur popup mein "Delete for everyone" par click karein.',
    ],
    'You can edit any sent WhatsApp text message within 15 minutes!',
    'Message bhejne ke 15 minute ke andar aap use "Edit" karke poora kar sakte hain.',
    ['half-written', 'accidentally send', 'edit message', 'delete']
  ),

  // 4. Voice notes
  makeGuide(
    'wa-vn-tap-or-hold',
    'voice-notes',
    'Not knowing whether to tap or hold the mic button',
    'Mic button ko tap karein ya dabakar rakhein — ye samajh na aana',
    'Learn the difference between holding to record and tapping to switch modes.',
    'WhatsApp par voice message bhejne ke liye Mic button dabakar rakhna.',
    [
      'Look at the green Microphone circle in the bottom-right corner when the text box is empty.',
      'Press and HOLD your finger down on the Microphone button — do not lift it yet.',
      'Speak your message clearly while holding, then lift your finger to send it.',
    ],
    [
      'Neeche daayein kone mein hara Microphone button dekhein.',
      'Us par ungli DABAKAR rakhein — turant chhodein nahi.',
      'Dabaye rakhkar apni baat bolein, aur bolna khatam hone par hi ungli hatayein.',
    ],
    'Wait 1 second after pressing the mic before you start speaking so the first word is not cut.',
    'Mic dabane ke 1 second baad bolna shuru karein taaki shuruat ka shabd na kate.',
    ['voice note', 'mic', 'tap', 'hold', 'record']
  ),
  makeGuide(
    'wa-vn-blank-cutoff',
    'voice-notes',
    'Releasing too early and sending a blank or cut-off note',
    'Jaldi ungli hata lene se khaali ya adhoore voice note chale jana',
    'Prevent cut-off voice notes and delete accidental recordings before sending.',
    'Awaaz katne se bachna aur galti se bana voice note delete karna.',
    [
      'Keep your finger pressed firmly on the green Microphone until 1 full second AFTER you finish your last word.',
      'While holding, watch the red timer counting seconds (0:01, 0:02...) on the left to confirm it is actually recording.',
      'If a cut-off voice note goes out by mistake, press and HOLD that note for 2 seconds, tap the Trash bin (Delete) icon in the top bar, and tap "Delete for everyone" in the popup.',
    ],
    [
      'Aakhiri shabd bolne ke 1 second baad tak hara Mic dabaye rakhein — jaldi ungli na hatayein.',
      'Dabate samay baayein taraf laal timer (0:01, 0:02...) chalta hua dekhein — tabhi recording sahi ho rahi hai.',
      'Agar adhoora note galti se chala jaye, to us voice note par 2 second ungli dabakar rakhein, sabse upar Delete (koodadaan 🗑️) icon dabayein aur popup mein "Delete for everyone" par tap karein.',
    ],
    'If holding the mic feels tiring, slide your finger upward onto the Lock icon!',
    'Agar ungli dabakar rakhna mushkil lage, to ungli upar Lock par khiska dein.',
    ['blank', 'cut off', 'released early', 'voice note']
  ),
  makeGuide(
    'wa-vn-slide-cancel-lock',
    'voice-notes',
    'Not knowing about slide-to-cancel and the lock option for long messages',
    'Slide-to-cancel aur lambe message ke liye Lock option na pata hona',
    'Cancel a mistake without sending, or lock recording hands-free.',
    'Galat recording ko bheje bina cancel karna ya bina ungli dabaye record karna.',
    [
      'To cancel while holding the mic: keep your finger on the screen and slide it to the LEFT ("Slide to cancel"). It deletes without sending.',
      'To record hands-free for a long message: press the mic and slide your finger UP toward the little Padlock icon.',
      'Once locked, lift your finger and speak comfortably. Tap the green Send button when finished, or the Trash icon to cancel.',
    ],
    [
      'Cancel karne ke liye: ungli bina hataye baayein (LEFT) taraf khiskayein — recording bina bheje mit jayegi.',
      'Lambe message ke liye: mic dabakar ungli UPAR bane Lock (taale) par khiskayein aur ungli chhod dein.',
      'Ab aaram se bolein; poora hone par hara Send button dabayein ya Trash button se mita dein.',
    ],
    'Using the Lock option prevents finger cramps on longer family updates.',
    'Lock karne se lambi baat bolte samay ungli dabaye rakhne ki zaroorat nahi padti.',
    ['slide to cancel', 'lock', 'long message', 'voice note']
  ),
  makeGuide(
    'wa-vn-speaker-public',
    'voice-notes',
    'Playing a voice note by accident through the speaker in public',
    'Public jagah par galti se voice note tez speaker par chal jana',
    'Switch any loud voice note instantly to your private ear speaker.',
    'Bheed mein speaker band karke voice note ko chupke se kaan ke paas sunna.',
    [
      'When you tap Play on a voice note, it plays on the loud speaker by default.',
      'To hear privately without anyone else hearing, immediately raise the phone to your ear like a normal phone call.',
      'The screen will go dark and the sound automatically switches to the quiet ear speaker!',
    ],
    [
      'Play dabate hi voice note tez speaker par chalta hai.',
      'Agar aap aas-paas ke logon ko nahi sunana chahte, to turant phone ko kaan se laga lein (jaise call par lagate hain).',
      'Awaaz apne aap tez speaker se band hokar dheeme kaan wale speaker par aa jayegi.',
    ],
    'Always lower media volume slightly before playing voice notes in public places.',
    'Bahar ya mehmaano ke beech Play dabane se pehle side button se awaaz kam kar lein.',
    ['speaker', 'public', 'loud', 'earpiece', 'voice note']
  ),
  makeGuide(
    'wa-vn-not-hearing',
    'voice-notes',
    'Not hearing notes (volume, silent mode, earpiece vs. speaker)',
    'Voice note sunai na dena (awaaz kam, silent mode ya kaan ka speaker)',
    'Quick checklist when a WhatsApp voice message plays with no sound.',
    'Agar voice message chal raha ho par awaaz na aaye to ye 3 cheezein check karein.',
    [
      'While the voice note is playing, press the physical Volume Up button on the side of your phone several times.',
      'Make sure your fingers or phone cover are not covering the proximity sensor near the top of the screen (which switches sound to the quiet earpiece).',
      'Check if Bluetooth earphones or a speaker are connected nearby and taking the audio.',
    ],
    [
      'Voice note chalte samay phone ke side wala Volume Up button kayi baar dabayein.',
      'Dhyan dein ki screen ke sabse upar wale hisse par haath ya cover na ho (warna phone ko lagta hai ki aapne kaan par lagaya hai aur awaaz dheemi ho jaati hai).',
      'Check karein ki Bluetooth earphone ya speaker to connect nahi hai.',
    ],
    'Always press Volume Up WHILE the voice note is playing so it raises Media volume, not just Ring volume.',
    'Volume Up button tabhi dabayein jab voice note CHAL raha ho — tabhi awaaz badhti hai.',
    ['volume', 'silent', 'no sound', 'earpiece', 'speaker', 'hear']
  ),
  makeGuide(
    'wa-vn-speed-replay',
    'voice-notes',
    'Not knowing how to speed up or replay',
    'Voice note ko dubara chalana ya uski speed kam-zyada karna na aana',
    'Replay a missed line or reset 1.5x / 2x speed back to normal 1x.',
    'Voice note ko peeche karke dubara sunna aur tez speed ko normal (1x) karna.',
    [
      'To replay from the start or a specific spot: drag the tiny dot on the voice note line backward to the left, or tap Play again.',
      'If someone sounds too fast like a cartoon, look at the little "1.5x" or "2x" badge on the voice note while it plays.',
      'Tap that badge until it says "1x" — now it will play at normal, calm speed.',
    ],
    [
      'Dubara sunne ke liye voice note ki line par bane chhote gole dot ko baayein taraf khiskayein ya dobara Play dabayein.',
      'Agar awaaz bahut tez lag rahi ho, to chalte hue note par "1.5x" ya "2x" likhe button par tap karein.',
      'Jab us par "1x" likha aa jaye, tab awaaz normal speed par chalegi.',
    ],
    'Keep the speed on "1x" for clear, easy-to-follow speech.',
    'Saaf sunne ke liye speed ko hamesha "1x" par rakhein.',
    ['speed', '1x', '2x', 'replay', 'fast', 'voice note']
  ),

  // 5. Calls and video calls
  makeGuide(
    'wa-call-voice-vs-video',
    'calls-video-calls',
    'Telling apart voice call and video call buttons',
    'Voice call aur Video call button ke beech farq samajhna',
    'Know which top-right icon starts an audio-only call vs. a face-to-face video call.',
    'Awaaz wali call aur chehra dikhne wali video call ke buttons ki pehchan.',
    [
      'Open any person’s chat and look at the top-right corner.',
      'The Video Camera icon (rectangle with a small triangle) starts a VIDEO call where you see each other.',
      'The Telephone Receiver icon starts a VOICE call (audio only, no camera).',
    ],
    [
      'Kisi ki chat kholein aur sabse upar daayein kone mein dekhein.',
      'Video Camera jaisa icon dabane se VIDEO call lagti hai (jisme chehra dikhta hai).',
      'Telephone jaisa icon dabane se sirf VOICE call (awaaz wali call) lagti hai.',
    ],
    'If you are not ready to be on camera, always tap the Telephone icon!',
    'Agar aap camera par nahi aana chahte, to sirf Telephone wala icon dabayein.',
    ['voice call', 'video call', 'button', 'icon', 'difference']
  ),
  makeGuide(
    'wa-call-answer-locked',
    'calls-video-calls',
    'Not knowing how to answer, especially when the phone is locked',
    'Phone lock hone par WhatsApp call kaise uthayein — samajh na aana',
    'Swipe up or tap Answer cleanly when a WhatsApp call rings on a locked screen.',
    'Screen lock hone par aane wali WhatsApp call ko sahi tareeke se uthana.',
    [
      'When your phone rings on a locked screen, look for the green Phone button at the bottom.',
      'Do not just tap it quickly if it has an up-arrow — place your finger on the green button and SWIPE UP toward the middle of the screen.',
      'On some phones (like iPhone or unlocked screens), you simply tap the green "Accept / Answer" button once.',
    ],
    [
      'Phone lock hone par jab ghanti baje, to neeche hara Phone button dekhein.',
      'Agar uske upar chhota teer bana ho, to hara button dabakar UPAR (swipe up) khiskayein.',
      'Agar screen khuli ho ya "Accept" likha ho, to bas ek baar hara button tap karein.',
    ],
    'If you see an upward arrow animation on the green circle, always swipe upward rather than tapping.',
    'Hara button upar ki taraf hilta dikhe to ungli se upar slide karein — turant uth jayegi.',
    ['answer', 'locked screen', 'pick up', 'incoming call', 'swipe']
  ),
  makeGuide(
    'wa-call-missed-silent',
    'calls-video-calls',
    'Missing calls because of silent mode or notifications being off',
    'Silent mode ya notifications band hone ki wajah se calls miss ho jana',
    'Check ringtone volume, Do Not Disturb, and WhatsApp call permissions.',
    'Calls ki ghanti na bajne par silent mode aur notification settings check karna.',
    [
      'Check the top quick-settings panel (swipe down from the top of your screen) to make sure "Silent", "Mute", or "Do Not Disturb" is turned OFF.',
      'Press Volume Up and tap the settings icon on the volume slider to raise the "Ring" volume bar.',
      'Open Phone Settings > Apps > WhatsApp > Notifications and make sure "Call notifications" are ON.',
    ],
    [
      'Screen ko upar se neeche khiska kar dekhein ki "Silent" ya "Do Not Disturb" chalu to nahi hai — use band karein.',
      'Volume Up dabakar "Ring" ki line ko poora aage badhayein.',
      'Phone Settings > Apps > WhatsApp > Notifications mein jakar "Call notifications" ON rakhein.',
    ],
    'Keep "Do Not Disturb" off during the day so family calls always ring loudly.',
    'Din mein "Do Not Disturb" band rakhein taaki parivaar ki call ki ghanti saaf baje.',
    ['missed calls', 'silent mode', 'notifications off', 'ringtone']
  ),
  makeGuide(
    'wa-call-camera-flip',
    'calls-video-calls',
    'Camera pointing at the ceiling, or no idea how to flip it',
    'Video call par camera chhat (ceiling) ki taraf hona ya palatna na aana',
    'Switch between front selfie camera and back camera in one tap.',
    'Video call mein saamne aur peeche ke camera ko aasaani se badalna.',
    [
      'During a video call, tap the screen once if the bottom buttons have hidden.',
      'Look at the bottom bar for the Camera icon with two curved arrows inside it (Flip Camera).',
      'Tap it once to switch between your face (front camera) and what is in front of you (back camera).',
    ],
    [
      'Video call ke dauran agar buttons chhup gaye hon to screen par ek baar tap karein.',
      'Neeche wali patti mein ghoomte hue teer wala Camera icon (Flip Camera) dabayein.',
      'Ek tap mein camera aapke chehre (front) ya saamne ki cheezon (back) par aa jayega.',
    ],
    'Hold the phone steady at eye or chest height so your face stays centered in the small box.',
    'Phone ko chehre ke saamne thoda ooncha rakhein — aapka chehra chhote box mein saaf dikhega.',
    ['camera', 'ceiling', 'flip', 'video call', 'front camera', 'back camera']
  ),
  makeGuide(
    'wa-call-muted-accident',
    'calls-video-calls',
    "Muting by accident and not knowing why the other person can't hear",
    'Galti se Mute dab jana aur saamne wale ko awaaz na jana',
    'Spot the crossed-out Microphone icon and unmute your call right away.',
    'Call par agar saamne wale ko aapki awaaz na jaye to Mute hatana.',
    [
      'During a call, look at the Microphone icon on the bottom bar.',
      'If the Microphone icon is lit up white or has a slash line across it, your mic is MUTED.',
      'Tap that Microphone icon once to turn off mute — now the other person can hear you again!',
    ],
    [
      'Call par neeche bane Microphone icon ko dekhein.',
      'Agar us par safed rang ya kati hui line (slash) dikh rahi hai, to aapka mic MUTE hai.',
      'Us par ek baar tap karke mute hata dein — aapki awaaz turant jaane lagegi.',
    ],
    'Avoid holding the screen against your cheek if it doesn’t turn off automatically, or use Speaker mode.',
    'Speaker mode par baat karne se gaal lagne par galti se Mute dabne ka dar nahi rehta.',
    ['mute', 'cant hear', 'microphone', 'call']
  ),
  makeGuide(
    'wa-call-poor-connection',
    'calls-video-calls',
    'Poor connection and not understanding why',
    'Call par awaaz atakna ya "Reconnecting" aana — wajah samajh na aana',
    'Understand why calls freeze and how to improve clarity right away.',
    'Video/voice call rukne par network theek karne ke aasaan upay.',
    [
      'Video calls need strong Wi-Fi or 4G/5G signal; if you see "Reconnecting" or frozen faces, move closer to your home Wi-Fi router or near a window.',
      'If video keeps freezing, end the video call and start a normal Voice call (Telephone icon) — voice calls need much less internet.',
      'Ask others on the same Wi-Fi not to download heavy movies during an important family call.',
    ],
    [
      'Video call ke liye achhe internet ki zaroorat hoti hai — agar awaaz atke to Wi-Fi router ya khidki ke paas jayein.',
      'Agar video baar-baar ruk rahi ho, to video call kaat kar Telephone button se Voice call karein — wo kam net mein bhi saaf chalti hai.',
      'Zaroorat ho to Wi-Fi band karke Mobile Data try karein (ya ulta).',
    ],
    'Voice calls stay clear even when your signal bar shows only 1 or 2 bars.',
    'Kam internet mein video call ke bajay normal Voice call hamesha zyaada saaf chalti hai.',
    ['poor connection', 'reconnecting', 'freezing', 'blurry call', 'network']
  ),

  // 6. Photos, videos, and files
  makeGuide(
    'wa-media-wrong-photo-person',
    'photos-videos-files',
    'Sending the wrong photo or sending it to the wrong person',
    'Galat photo ya galat vyakti ko photo bhej dena',
    'Check the recipient name before tapping Send, and delete mistakes quickly.',
    'Bhejne se pehle naam check karna aur galti hone par turant "Delete for everyone" karna.',
    [
      'Before tapping the green Send button on a photo, always check the person’s name shown at the top bar (or bottom-left of the photo preview) to confirm it is the right chat.',
      'If you sent a photo to the wrong person by mistake, press and HOLD that photo for 2 seconds immediately until a top action bar appears.',
      'Tap the Trash bin (Delete 🗑️) icon in the top bar, and in the popup menu tap "Delete for everyone" (NOT "Delete for me"!).',
    ],
    [
      'Photo bhejte samay Send dabane se pehle upar ya neeche baayein taraf vyakti ka naam zaroor padh lein ki chat sahi hai ya nahi.',
      'Agar photo galti se galat vyakti ko chali jaye, to turant us photo par 2 second ungli dabakar rakhein jab tak upar icons na dikhein.',
      'Sabse upar bane Delete (koodadaan 🗑️) icon par tap karein, fir khulne wale popup mein "Delete for everyone" par click karein ("Delete for me" par nahi!).',
    ],
    'Remember: "Delete for everyone" removes it from their phone too; "Delete for me" removes it only from yours.',
    'Dhyan dein: "Delete for everyone" dabane se hi saamne wale ke phone se photo hategi.',
    ['wrong photo', 'wrong person', 'delete for everyone', 'mistake']
  ),
  makeGuide(
    'wa-media-gallery-vs-camera',
    'photos-videos-files',
    'Not knowing how to attach from the gallery vs. camera',
    'Gallery ki purani photo bhejna aur Camera se nayi photo lene mein antar',
    'Know when to tap Camera vs. Paperclip > Gallery inside a chat.',
    'Pehle se khinchi photo (Gallery) ya turant photo khinchkar (Camera) bhejne ka tareeka.',
    [
      'To take a NEW photo right now: tap the Camera icon inside the message bar, point at what you want, and press the white shutter circle.',
      'To send an OLD photo already on your phone: tap the Paperclip (Pin) icon (or "+" on iPhone) > tap "Gallery / Photos".',
      'Tap the photo you want, then tap the green Send arrow.',
    ],
    [
      'Abhi turant nayi photo khinch kar bhejne ke liye: message box mein Camera icon dabayein.',
      'Phone mein pehle se rakhi photo bhejne ke liye: Paperclip (Pin) ya "+" icon dabayein > "Gallery / Photos" chunein.',
      'Apni pasand ki photo par tap karein aur hara Send teer dabayein.',
    ],
    'On Android, tapping the Camera icon also shows your recent Gallery photos at the bottom strip!',
    'Camera icon dabane par bhi neeche aapki haal ki Gallery photos dikh jaati hain.',
    ['gallery', 'camera', 'attach', 'paperclip', 'send photo']
  ),
  makeGuide(
    'wa-media-blurry-compressed',
    'photos-videos-files',
    'Photos being compressed or blurry',
    'WhatsApp par bheji gayi photos ka dhundhla (blurry) dikhna',
    'Send crisp, clear photos using the HD button before pressing Send.',
    'Photo bhejte samay HD option chunkar saaf aur clear photo bhejna.',
    [
      'Pick the photo you want to send from your Gallery inside WhatsApp.',
      'Before tapping Send, look at the very top of the screen for a small "HD" icon.',
      'Tap "HD" and choose "HD quality", then press the green Send arrow.',
    ],
    [
      'WhatsApp par bhejne ke liye Gallery se apni photo chunein.',
      'Send dabane se pehle sabse upar bane "HD" button par tap karein.',
      '"HD quality" chunein aur fir Send dabayein — photo bilkul saaf jayegi.',
    ],
    'Note that HD photos use slightly more data than standard photos, so use it for important memories.',
    'Important aur parivaar ki photos bhejte samay "HD" zaroor chunein.',
    ['blurry', 'compressed', 'hd', 'quality', 'clear photo']
  ),
  makeGuide(
    'wa-media-storage-full',
    'photos-videos-files',
    'Storage full, causing downloads to fail',
    'Phone ki storage bhar jane se photos aur videos download na hona',
    'Free up space safely inside WhatsApp without deleting important contacts.',
    'WhatsApp ke andar se hi purane bhaari videos saaf karke jagah khali karna.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Storage and data" > tap "Manage storage" at the top.',
      'Tap the "Larger than 5 MB" box to view heavy forwarded videos that are filling up your phone.',
      'Press and hold an unwanted video to select it (then tap others to select more), and tap the Trash bin (Delete 🗑️) icon in the top-right corner > "Delete".',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Storage and data" kholein, fir sabse upar "Manage storage" par tap karein.',
      'Yahan "Larger than 5 MB" box par tap karein — isse sabse bhaari forwarded videos dikhengi.',
      'Kisi faltu video par 2 second dabakar use chunein (fir doosre videos par tap karke chunein) aur sabse upar daayein kone mein Delete (koodadaan 🗑️) icon dabakar "Delete" karein.',
    ],
    'Deleting big forwarded videos frees huge space while keeping all your text chats safe!',
    'Sirf bade forward videos delete karne se bahut jagah khali hoti hai aur aapke messages surakshit rehte hain.',
    ['storage full', 'download fail', 'manage storage', 'space']
  ),
  makeGuide(
    'wa-media-save-photos',
    'photos-videos-files',
    'Not knowing how to save received photos',
    'WhatsApp par aayi hui photos ko phone ki Gallery mein save karna',
    'Make sure received photos appear inside your phone’s main Photos / Gallery app.',
    'WhatsApp par aayi photos phone ki Gallery mein dikhai dein, iski setting.',
    [
      'Open the photo in WhatsApp; if there is a downward arrow on it, tap it to download.',
      'Usually, downloaded photos automatically appear in your Phone Gallery under an album called "WhatsApp Images".',
      'If they don’t appear in Gallery: go to WhatsApp Settings > Chats and turn ON "Media visibility" (Android) or "Save to Photos" (iPhone).',
    ],
    [
      'WhatsApp mein photo par agar neeche teer (download) bana ho to us par tap karein.',
      'Aam taur par photo apne aap Gallery mein "WhatsApp Images" folder mein save ho jaati hai.',
      'Agar Gallery mein na dikhe: WhatsApp Settings > Chats mein jakar "Media visibility" (ya Save to Photos) ON karein.',
    ],
    'On a single photo, you can also tap the three dots (top-right) > "Save" if needed.',
    'Kisi bhi photo ko kholkar upar 3 dots se bhi "Save" kar sakte hain.',
    ['save photo', 'gallery', 'media visibility', 'download']
  ),
  makeGuide(
    'wa-media-open-pdfs',
    'photos-videos-files',
    'Opening documents or PDFs',
    'WhatsApp par aaye Documents ya PDF files (bill, report, ticket) kholna',
    'Open PDF tickets, medical reports, and bills sent on WhatsApp safely.',
    'Doctor ki report, rail ticket ya bijli bill jaisi PDF file ko kholkar padhna.',
    [
      'Tap the downward download arrow on the document box inside the chat.',
      'Once it finishes downloading, tap the document box again to open it.',
      'If the phone asks "Open with", choose "Drive PDF Viewer", "Files", or "Adobe Acrobat" and tap "Just once" or "Always".',
    ],
    [
      'Chat mein aaye document box par neeche teer dabakar use download karein.',
      'Download hone ke baad us box par ek baar aur tap karein.',
      'Agar phone pooche "Open with", to "Drive PDF Viewer" ya "Files" par tap karke "Always" chunein.',
    ],
    'Only open PDFs sent by people or organizations you actually know and trust.',
    'Sirf jaane-pehchane logon ya asli sansthaon dwara bheji gayi PDF hi kholein.',
    ['pdf', 'document', 'open file', 'report', 'ticket']
  ),
  makeGuide(
    'wa-media-auto-download',
    'photos-videos-files',
    'Auto-download filling up the phone',
    'Har group ki photos/videos apne aap download hokar phone bhar dena',
    'Stop WhatsApp from downloading every forward video automatically.',
    'Apne aap download hone wali setting band karna taaki data aur storage bache.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Storage and data".',
      'Under "Media auto-download", tap "When using mobile data", untick Photos, Audio, Videos, and Documents so every box is empty, and tap "OK".',
      'Tap "When connected on Wi-Fi" and untick Videos/Documents (or all items) and tap "OK" — now WhatsApp only downloads what YOU tap!',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Storage and data" par tap karein.',
      '"Media auto-download" ke neeche "When using mobile data" par tap karein, Photos, Audio, Videos aur Documents sabhi ke box se tick hata dein aur "OK" dabayein.',
      'Isi tarah "When connected on Wi-Fi" kholkar usmein se bhi ticks hata kar "OK" dabayein — ab sirf wahi photo/video download hogi jis par aap khud tap karenge.',
    ],
    'Turning off auto-download saves both mobile data and phone storage every day.',
    'Auto-download band karne se phone hang hona aur storage bharna ruk jaata hai.',
    ['auto download', 'storage', 'fill up', 'videos']
  ),

  // 7. Forwarded messages and misinformation
  makeGuide(
    'wa-fwd-check-truth',
    'forwarded-misinformation',
    "Forwarding messages without checking whether they're true",
    'Sach aur jhooth jaanche bina messages aage forward kar dena',
    'Pause for 10 seconds before forwarding breaking news or alerts.',
    'Kisi bhi khabar ya sandesh ko aage bhejne se pehle sachai check karne ki aadat.',
    [
      'Before tapping the Forward arrow, ask: "Who wrote this, and did a trusted newspaper or TV channel confirm it?"',
      'Be extra careful with emotional, shocking, or angry messages designed to make you forward immediately.',
      'If unsure, ask a family member or search the headline on Google News before sharing.',
    ],
    [
      'Forward teer dabane se pehle 10 second rukein aur sochein: kya ye baat kisi bharosemand news mein aayi hai?',
      'Bahut darane wale ya gusse wale messages aksar jhoothe hote hain.',
      'Shaq ho to aage bhejne ke bajay pehle parivaar se confirm kar lein.',
    ],
    'Not forwarding an unverified rumor protects your friends and family from worry.',
    'Jhoothi khabar na bhejna sabse badi samajhdari hai.',
    ['forward', 'fake news', 'check truth', 'verify']
  ),
  makeGuide(
    'wa-fwd-chain-health-rumors',
    'forwarded-misinformation',
    'Health tips, political rumors, and "forward to 10 people" chain messages',
    'Gharelu nuskhe, afwaahein aur "10 logon ko bhejein" wale chain messages',
    'Why you should never trust medical cures or chain threats on WhatsApp.',
    'WhatsApp par aane wale ilaaj aur "10 logon ko forward karein" wale messages ka sach.',
    [
      'Never follow home remedies or stop prescribed medicines because of a WhatsApp forward — always ask your doctor first.',
      'Messages that say "Forward to 10 people for good luck or your account will close" are 100% fake.',
      'Delete them calmly without forwarding to anyone.',
    ],
    [
      'WhatsApp par likhe kisi bhi nuskhe se apni dawai na badlein — hamesha apne doctor se poochein.',
      'Jo message bole "10 logon ko bhejein warna account band ho jayega ya bura hoga", wo bilkul jhooth hota hai.',
      'Aise messages ko bina kisi ko bheje delete kar dein.',
    ],
    'WhatsApp NEVER asks you to forward a message to keep your account active.',
    'Kisi message ko forward na karne se kabhi kuch bura nahi hota — befikr rahein.',
    ['health tips', 'rumors', 'forward to 10', 'chain message']
  ),
  makeGuide(
    'wa-fwd-looks-official',
    'forwarded-misinformation',
    'Believing everything that looks official',
    'Sarkari ya bank jaisa dikhne wala har message sach maan lena',
    'Scammers copy government, bank, and WhatsApp logos to look real.',
    'Logo aur stamp dikhne ka matlab ye nahi ki message asli hai.',
    [
      'Anyone can put a bank, hospital, or government logo on an image or PDF.',
      'Check for spelling mistakes, strange website links, or demands for money/personal details.',
      'Real government schemes and banks announce updates on official `.gov.in` websites or in person at your branch.',
    ],
    [
      'Aaj kal koi bhi nakaal karke bank ya sarkar ka logo laga sakta hai.',
      'Message mein galat spelling, ajeeb link ya turant paise maangne par shaq karein.',
      'Asli jankari ke liye seedha bank branch ya sarkar ki official `.gov.in` website par bharosa karein.',
    ],
    'An official logo inside a forwarded WhatsApp message does NOT make it real.',
    'Sirf bada logo ya badge dekhkar kisi message par bharosa na karein.',
    ['official', 'logo', 'fake alert', 'government', 'bank']
  ),
  makeGuide(
    'wa-fwd-many-times',
    'forwarded-misinformation',
    'Not recognising "forwarded many times" labels',
    '"Forwarded many times" (double arrow) label ka matlab na samajhna',
    'What the single-arrow and double-arrow Forwarded labels warn you about.',
    'Message ke upar likhe "Forwarded many times" nishaan ki pehchan.',
    [
      'When a message shows a single arrow and says "Forwarded", someone copied it from another chat.',
      'When a message shows TWO arrows and says "Forwarded many times", it has been passed around endlessly and nobody knows who originally wrote it.',
      'Treat "Forwarded many times" messages with extra caution — many rumors travel this way.',
    ],
    [
      'Ek teer aur "Forwarded" ka matlab hai ye message kisi aur ki chat se aage bheja gaya hai.',
      'DO teer aur "Forwarded many times" ka matlab hai ye message bahut saare logon ne aage bheja hai aur iska asli source pata nahi hai.',
      'Aise double-teer wale messages par aankh band karke bharosa na karein.',
    ],
    'WhatsApp added the double arrow specifically to help warn users about viral rumors.',
    'Double teer WhatsApp ne aapki suraksha ke liye banaya hai taaki aap savdhaan rahein.',
    ['forwarded many times', 'double arrow', 'label', 'misinformation']
  ),

  // 8. Scams and safety
  makeGuide(
    'wa-scam-kyc-lottery-bill',
    'scams-safety',
    'Fake lottery, job, KYC, bank, and electricity bill messages',
    'Fake lottery, naukri, KYC, bank aur bijli bill katne ke jhoothe messages',
    'Recognize common panic and prize scams targeting bank accounts.',
    'Bijli katne, bank KYC band hone ya lottery lagne wale dhokhadhadi messages se bachav.',
    [
      'If a message says "Your electricity will be cut tonight" or "Update bank KYC immediately or account blocks", STOP — it is a scam.',
      'If a message says you won a lottery, KBC prize, or easy job without applying, it is fake.',
      'Never call the phone number written inside that message or click the link.',
    ],
    [
      'Agar message kahe "Aaj raat bijli kat jayegi" ya "Bank KYC band ho jayegi", to rukein — ye 100% fraud hai.',
      'Bina hissa liye lottery, inaam ya ghar baithe kaam ke messages jhoothe hote hain.',
      'Us message mein diye number par call na karein aur link par click na karein.',
    ],
    'Real electricity boards and banks NEVER ask for KYC updates via random WhatsApp numbers.',
    'Asli bank ya bijli vibhag kabhi WhatsApp par dhamki dekar KYC nahi maangta.',
    ['lottery', 'kyc', 'electricity bill', 'bank', 'job', 'scam']
  ),
  makeGuide(
    'wa-scam-impersonation',
    'scams-safety',
    'Impersonation scams ("Hi Mum/Dad, new number")',
    'Parivaar ban-kar dhokha ("Hi Mummy/Papa, mera naya number hai")',
    'Verify before sending money when someone claims to be your child or friend from a new number.',
    'Agar koi anjaan number se beta, beti ya dost bankar paise maange to kya karein.',
    [
      'Scammers message from an unknown number pretending: "Hi Mum/Dad, my phone broke, this is my new number, please send money urgently."',
      'Do NOT reply with money or bank details on that new number.',
      'Always call your child’s or friend’s OLD saved number directly to confirm if it is really them.',
    ],
    [
      'Thag anjaan number se likhte hain: "Mummy/Papa mera phone toot gaya, ye naya number hai, turant paise bhejo."',
      'Us naye number par kabhi bhi paise na bhejein.',
      'Pehle apne bete, beti ya dost ke PURANE saved number par phone karke awaaz pehchanein.',
    ],
    'Even if their profile photo looks like your relative, anyone can download a photo and pretend!',
    'Profile photo dekhkar bharosa na karein — hamesha purane number par call karke confirm karein.',
    ['impersonation', 'new number', 'mum', 'dad', 'urgent money']
  ),
  makeGuide(
    'wa-scam-suspicious-links',
    'scams-safety',
    'Clicking suspicious links',
    'Anjaan aur shaq wale neele links (Blue links) par click kar dena',
    'Why unknown links are dangerous and how to stay safe.',
    'Anjaan websites ke links par click karne se bachne ke niyam.',
    [
      'Unknown blue links (like `bit.ly/...` or strange `.xyz` sites promising free gifts or festival offers) can steal details or install harmful apps.',
      'Do not tap links sent by unknown numbers or inside viral forwarded offers.',
      'If you clicked one by mistake, close the browser tab immediately and do NOT enter any name, phone number, PIN, or card details.',
    ],
    [
      'Anjaan neele links (jo free gift, recharge ya saste offer ka lalach dein) khatarnaak ho sakte hain.',
      'Aise links par ungli se tap na karein.',
      'Agar galti se tap ho jaye, to turant screen band (Back) kar dein aur wahan koi number, OTP ya bank details na bharein.',
    ],
    'If a site asks you to download an ".apk" file outside Play Store, close it right away!',
    'WhatsApp par aayi kisi ".apk" file ko kabhi install na karein.',
    ['links', 'suspicious link', 'blue link', 'phishing', 'apk']
  ),
  makeGuide(
    'wa-scam-sharing-otps',
    'scams-safety',
    'Sharing OTPs when asked',
    'Kisi ke maangne par apna 6-digit OTP bata dena',
    'Never share any SMS OTP — not even with someone claiming to be a friend or support.',
    'Apna OTP kisi ko bhi na batane ka sabse zaroori niyam.',
    [
      'A 6-digit OTP is the digital key to your bank account or your WhatsApp account.',
      'If someone messages or calls saying "I sent a 6-digit code to your phone by mistake, please tell me", DO NOT share it — they are trying to take over your WhatsApp!',
      'Real bank staff, police, and WhatsApp support NEVER ask for your OTP.',
    ],
    [
      'OTP aapke bank ya WhatsApp ki chaabi hai.',
      'Agar koi bole "Galti se aapke phone par ek 6-digit code gaya hai, mujhe bata dijiye", to BILKUL na batayein — wo aapka WhatsApp chura sakte hain.',
      'Asli bank ya police kabhi OTP nahi maangti.',
    ],
    'One golden rule: NEVER read out an OTP to anyone over a call or WhatsApp.',
    'Ek pakka niyam: Apna OTP kisi ke saath share na karein.',
    ['otp', 'code', 'share otp', 'fraud']
  ),
  makeGuide(
    'wa-scam-unknown-video-calls',
    'scams-safety',
    'Unknown video calls and blackmail attempts',
    'Anjaan video calls aur blackmail ki dhamki se bachna',
    'How to handle suspicious video calls from unknown numbers safely.',
    'Anjaan number se video call aaye to kya karein aur dhamki se kaise bachein.',
    [
      'Never answer video calls from unknown numbers (especially numbers starting with foreign codes or strangers).',
      'If you answered by mistake and see anything inappropriate, hang up immediately and block the number.',
      'If anyone threatens you with a recorded video or asks for money, DO NOT pay a single rupee — tell a trusted family member right away and report to Cyber Crime (1930).',
    ],
    [
      'Anjaan numbers se aane wali video call kabhi na uthayein.',
      'Agar galti se uth jaye aur kuch galat dikhe, to turant laal button dabakar call kaat dein aur number Block karein.',
      'Agar koi video dikhakar paise maange ya dhamki de, to dar kar paise na dein — parivaar ko batayein aur Cyber Helpline 1930 par madad lein.',
    ],
    'You can also turn ON "Silence unknown callers" in WhatsApp Settings > Privacy > Calls!',
    'WhatsApp Settings > Privacy > Calls mein "Silence unknown callers" ON kar dein — anjaan calls nahi bajengi.',
    ['unknown video call', 'blackmail', 'sextortion', '1930', 'silence unknown callers']
  ),
  makeGuide(
    'wa-scam-fake-customer-care',
    'scams-safety',
    'Fake customer care numbers',
    'Google ya WhatsApp par milne wale jhoothe customer care numbers',
    'Avoid scammers posing as courier, bank, or airline helpline agents.',
    'Nakli customer care numbers se bachne aur asli helpline dhundhne ka tareeka.',
    [
      'Scammers put fake helpline numbers on Google Maps and social media for banks, couriers, and gas agencies.',
      'Always get customer care numbers ONLY from the back of your bank card, your official passbook, or the company’s official app/website.',
      'Never install screen-sharing apps (like AnyDesk or TeamViewer) if a "helpline" agent asks you to.',
    ],
    [
      'Thag Google par banks, courier aur gas agency ke nakli helpline number daal dete hain.',
      'Customer care number hamesha apni bank passbook, ATM card ke peeche ya company ke asli app se hi lein.',
      'Agar koi phone par "AnyDesk" ya screen-share app download karne ko bole, to turant call kaat dein.',
    ],
    'Real customer care never asks you to transfer Rs. 1 or Rs. 10 to "activate" a refund.',
    'Refund lene ke liye kabhi bhi UPI PIN daalne ya chhote paise bhejne ki zaroorat nahi hoti.',
    ['customer care', 'helpline', 'fake number', 'anydesk']
  ),
  makeGuide(
    'wa-scam-block-report',
    'scams-safety',
    'Not knowing how to block or report a number',
    'Kisi anjaan ya pareshan karne wale number ko Block aur Report karna',
    'Stop unwanted messages and warn WhatsApp about spam numbers in 3 taps.',
    'Anjaan ya fraud number ko hamesha ke liye band (Block) karne ka tareeka.',
    [
      'Open the chat of the unknown or scam number in WhatsApp.',
      'Tap their phone number or name at the very top bar of the chat screen, then scroll all the way down to the bottom of their profile page.',
      'Tap red "Block" (to stop them calling or messaging you) or "Report and block", then tap "Block" again in the confirmation popup.',
    ],
    [
      'WhatsApp mein us anjaan ya fraud number ki chat kholein.',
      'Chat ke sabse upar patti par unke number ya naam par tap karein, fir khulne wale page mein bilkul neeche scroll karein.',
      'Neeche laal rang ke "Block" (ya "Report and block") par tap karein, aur popup mein dobara "Block" par click karein.',
    ],
    'Blocking is silent — the other person is not told "You were blocked", they just cannot reach you.',
    'Block karne ke baad wo vyakti aapko kabhi call ya message nahi kar payega.',
    ['block', 'report', 'spam', 'stop messages']
  ),

  // 9. Privacy and settings
  makeGuide(
    'wa-priv-photo-status-lastseen',
    'privacy-settings',
    'Not knowing who can see their profile photo, status, and last seen',
    'Profile photo, Status aur Last Seen kaun dekh sakta hai — ye set karna',
    'Limit your photo, online status, and last seen to people you actually know.',
    'Apni profile photo aur online samay sirf apne contacts tak seemit rakhna.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Privacy".',
      'Tap "Last seen and online", then "Profile photo", and then "About" one by one.',
      'In each screen, tap "My contacts" (instead of "Everyone") so unknown numbers cannot see your photo or when you were last online.',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Privacy" par tap karein.',
      '"Last seen and online", fir "Profile photo", aur fir "About" par ek-ek karke tap karein.',
      'Har jagah "Everyone" ke bajay "My contacts" chunein — ab anjaan numbers aapki photo ya online samay nahi dekh payenge.',
    ],
    'Choosing "My contacts" keeps your WhatsApp private from random unknown numbers.',
    '"My contacts" sabse surakshit aur aasaan option hai.',
    ['privacy', 'profile photo', 'last seen', 'status', 'my contacts']
  ),
  makeGuide(
    'wa-priv-unknown-groups',
    'privacy-settings',
    'Being added to unknown groups',
    'Anjaan groups mein jode jane se rokne ki privacy setting',
    'Control who is allowed to add you to WhatsApp groups.',
    'Privacy settings mein jakar anjaan group invites band karna.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Privacy" > scroll down and tap "Groups".',
      'Select "My contacts" (or "My contacts except..." if you want to exclude anyone) and tap "Done" / the green checkmark (✓).',
      'Now unknown people cannot add you directly to groups — they can only send an invite link which you can safely ignore.',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Privacy" > "Groups" par tap karein.',
      '"My contacts" par tap karein aur neeche "Done" (ya hara ✓) button dabayein.',
      'Ab koi bhi anjaan vyakti aapko bina pooche kisi group mein nahi jod sakega.',
    ],
    'Check this setting once and you stay protected from spam groups permanently.',
    'Ek baar ye setting karne se spam groups ki pareshani khatam ho jaati hai.',
    ['unknown groups', 'privacy', 'group settings']
  ),
  makeGuide(
    'wa-priv-strangers-messaging',
    'privacy-settings',
    'Strangers messaging them',
    'Anjaan logon ke messages aur calls se bachna',
    'Silence unknown callers and safely handle messages from unsaved numbers.',
    'Bina save kiye hue anjaan numbers se aane wale messages aur calls ko sambhalna.',
    [
      'If a stranger messages you, do not reply until you verify who they are.',
      'Go to WhatsApp > Settings > Privacy > Calls and turn ON "Silence unknown callers".',
      'For unwanted messages, tap "Block" right on the warning banner shown at the top of the unknown chat.',
    ],
    [
      'Agar kisi anjaan number se message aaye, to pehchan confirm kiye bina jawab na dein.',
      'WhatsApp > Settings > Privacy > Calls mein jakar "Silence unknown callers" ON karein.',
      'Anjaan chat ke upar dikhne wale "Block" button se turant block kar sakte hain.',
    ],
    'Silenced unknown calls still show in your Calls tab just in case a doctor or courier called, without ringing.',
    'Silence karne se phone nahi bajega, par zaroori missed call aap Calls tab mein dekh sakenge.',
    ['strangers', 'unknown messages', 'silence callers', 'privacy']
  ),
  makeGuide(
    'wa-priv-accidental-location',
    'privacy-settings',
    'Accidentally sharing location',
    'Galti se apni Location bhej dena ya Live Location band karna',
    'Stop sharing live location immediately if sent by mistake.',
    'Agar galti se kisi ko apni location chali jaye to use turant band karna.',
    [
      'If you shared "Live location" by mistake, open that chat, look at the map box you sent, and tap red "Stop sharing" right under the map > confirm "Stop".',
      'If you sent a single static location pin by mistake, press and hold that map bubble for 2 seconds, tap the Trash bin (Delete 🗑️) icon in the top bar, and tap "Delete for everyone".',
      'Next time you tap the Paperclip (Pin) icon inside a chat, be careful to tap "Gallery" or "Document" rather than "Location".',
    ],
    [
      'Agar galti se "Live location" chali gayi ho, to usi chat mein map box ke bilkul neeche laal rang ke "Stop sharing" par tap karein aur popup mein "Stop" dabayein.',
      'Agar ek static location pin gayi ho, to us map par 2 second ungli dabakar rakhein, sabse upar Delete (koodadaan 🗑️) icon dabayein aur "Delete for everyone" par click karein.',
      'Agli baar chat mein Paperclip (Pin) dabate samay dhyan se "Gallery" hi chunein, "Location" par tap na karein.',
    ],
    'Only share your Live Location with trusted family members when travelling.',
    'Location sirf safar ke samay apne bharosemand parivaar ke saath hi share karein.',
    ['location', 'live location', 'stop sharing', 'accidental']
  ),
  makeGuide(
    'wa-priv-two-step',
    'privacy-settings',
    'Not knowing about two-step verification',
    'Two-step verification (6-digit suraksha PIN) ke baare mein jaanna',
    'Add an extra 6-digit security PIN so nobody can steal your WhatsApp account.',
    'Apne WhatsApp ko chori hone se bachane ke liye 6-digit PIN lock lagana.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Account" > tap "Two-step verification".',
      'Tap the green "Turn on" button at the bottom, type an easy-to-remember 6-digit PIN twice to confirm it (and write it down safely in a home diary).',
      'Add your email address (or ask family to add theirs) and tap "Save", so if you ever forget the PIN, you can reset it easily.',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Account" > "Two-step verification" par tap karein.',
      'Neeche hara "Turn on" button dabayein, apni pasand ka ek aasaan 6-digit PIN do baar daalein (aur use ghar ki safe diary mein likh lein).',
      'Aage apna email address daalkar "Save" dabayein taaki kabhi PIN bhoolne par aasaani se reset ho sake.',
    ],
    'WhatsApp will occasionally ask you to enter this PIN just to help you remember it.',
    'Kabhi-kabhi WhatsApp yaad dilane ke liye ye PIN poochega — bas wahi 6 ank daal dein.',
    ['two-step verification', 'pin', 'security', 'account']
  ),
  makeGuide(
    'wa-priv-hacking-fears',
    'privacy-settings',
    'Fear of "WhatsApp hacking," and not knowing how to tell real from fake warnings',
    '"WhatsApp hack ho jayega" ka dar aur asli vs nakli chetavni ki pehchan',
    'Check Linked Devices to be 100% sure nobody else is reading your WhatsApp.',
    'Check karna ki aapka WhatsApp sirf aapke phone mein hi chal raha hai.',
    [
      'Ignore forwarded messages claiming "Your WhatsApp is hacked unless you forward this" — those are 100% fake.',
      'To check for real whether any computer or unknown phone is connected: on the main Chats screen, tap the top-right 3 dots (⋮) and tap "Linked devices".',
      'Look at the "Device status" list — if you see any unknown browser or device you do not recognize, tap it and tap "Log out".',
    ],
    [
      '"Aapka WhatsApp hack ho gaya hai" wale forwarded messages bilkul jhoothe hote hain — inhein ignore karein.',
      'Asli check karne ke liye Chats screen par sabse upar 3 dots (⋮) dabakar "Linked devices" par tap karein.',
      'Agar list mein koi aisa computer ya browser dikhe jise aap nahi pehchante, to us par tap karein aur "Log out" dabayein.',
    ],
    'With Two-step verification ON and Linked Devices clear, your WhatsApp is completely safe.',
    'Two-step PIN aur Linked Devices saaf hone par aapka WhatsApp poori tarah surakshit hai.',
    ['hacking', 'hacked', 'linked devices', 'fake warning']
  ),

  // 10. Notifications and phone problems
  makeGuide(
    'wa-notif-missing-or-many',
    'notifications-phone',
    'Notifications not appearing, or too many',
    'Messages ki notification na aana ya bahut zyada notifications aana',
    'Turn notifications ON for important family chats and mute noisy groups.',
    'Zaroori messages ki ghanti bajana aur faltu group notifications kam karna.',
    [
      'If no notifications appear at all: open Phone Settings > Apps > WhatsApp > Notifications and make sure "Show notifications" is ON.',
      'If you get too many alerts all day: mute noisy groups (open group > tap name > Notifications > Mute "Always").',
      'You can also Pin your top 3 family chats so they always stay at the very top of your screen.',
    ],
    [
      'Agar bilkul notification na aaye: Phone Settings > Apps > WhatsApp > Notifications ko ON karein.',
      'Agar bahut zyada alerts aate hon: shor wale groups ko Mute ("Always") kar dein.',
      'Apni zaroori 3 family chats ko upar Pin karke rakh sakte hain.',
    ],
    'Muting busy groups lets you stay relaxed while never missing family messages.',
    'Groups ko Mute karne se sirf kaam ke personal messages par dhyan rehta hai.',
    ['notifications', 'missing alerts', 'too many', 'mute']
  ),
  makeGuide(
    'wa-notif-sound-vibration',
    'notifications-phone',
    'Sound or vibration settings confusing',
    'Message ki ghanti (tone) aur vibration settings samajh na aana',
    'Set a clear, audible message tone and vibration inside WhatsApp.',
    'WhatsApp ke andar message aur call ki ghanti ki awaaz aur vibration set karna.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > tap "Notifications".',
      'Under "Messages", tap "Notification tone", listen to a few chimes, tap a clear loud tone, and tap "OK".',
      'Next, tap "Vibrate" just below it and choose "Default" or "Long" so you feel alerts even when the phone is in a pocket or purse.',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" > "Notifications" par tap karein.',
      '"Messages" ke neeche "Notification tone" par tap karein, alag-alag ghantiyan sunkar ek saaf aur tez tone chunein aur "OK" dabayein.',
      'Uske bilkul neeche "Vibrate" par tap karke "Default" ya "Long" chunein taaki jeb ya bag mein phone hone par bhi pata chale.',
    ],
    'Keep "Conversation tones" ON if you like gentle clicks when chatting, or OFF for quiet typing.',
    'Agar chat ke andar ki chhoti awaazein pasand na hon to "Conversation tones" band kar dein.',
    ['sound', 'vibration', 'ringtone', 'tone', 'notifications']
  ),
  makeGuide(
    'wa-notif-battery-saver',
    'notifications-phone',
    'Battery saver stopping WhatsApp from working in the background',
    'Battery Saver chalu hone se WhatsApp ke messages der se aana',
    'Why Battery Saver delays messages and how to allow WhatsApp to run smoothly.',
    'Battery Saver band karne ya WhatsApp ko background mein chalu rakhne ka tareeka.',
    [
      'When "Battery Saver" mode is ON, the phone pauses background apps, so WhatsApp messages arrive only when you open the app.',
      'Swipe down from the top of your screen and turn OFF "Battery Saver" when you are at home near a charger.',
      'Or go to Phone Settings > Apps > WhatsApp > Battery and select "Unrestricted".',
    ],
    [
      'Battery Saver ON hone par phone WhatsApp ko peeche band kar deta hai, isliye messages tabhi aate hain jab aap app kholte hain.',
      'Ghar par hone par screen ke upar se Battery Saver band rakhein.',
      'Phone Settings > Apps > WhatsApp > Battery mein jakar "Unrestricted" chunne se messages samay par aayenge.',
    ],
    'Charge your phone when battery drops to 20% instead of keeping Battery Saver on all day.',
    'Poora din Battery Saver chalu rakhne ke bajay 20% par phone charge par laga dein.',
    ['battery saver', 'background', 'delayed messages']
  ),
  makeGuide(
    'wa-notif-storage-slow',
    'notifications-phone',
    'Phone storage full, causing slow performance',
    'Phone ki storage bhar jane se phone ka slow chalna ya hang hona',
    'Clear heavy WhatsApp videos to make your phone faster right away.',
    'Phone ki raftaar badhane ke liye WhatsApp ke bhaari videos aur cache saaf karna.',
    [
      'Open WhatsApp > Settings > Storage and data > Manage storage.',
      'Check the bar at the top showing how much space WhatsApp is using.',
      'Open "Forwarded many times" or "Larger than 5 MB" and delete old videos you have already watched.',
    ],
    [
      'WhatsApp > Settings > Storage and data > Manage storage kholein.',
      'Upar dekhein ki WhatsApp ne kitni jagah gher rakhi hai.',
      '"Forwarded many times" ya "Larger than 5 MB" kholkar purane dekhe hue videos delete kar dein.',
    ],
    'Restarting your phone once a week also clears temporary memory and reduces lag.',
    'Hafte mein ek baar phone Restart karne se bhi phone tezi se chalta hai.',
    ['storage full', 'slow', 'hang', 'lag', 'performance']
  ),
  makeGuide(
    'wa-notif-app-updates',
    'notifications-phone',
    'Not knowing about app updates, or an old version no longer working',
    'WhatsApp update karna na aana ya purana version band ho jana',
    'Update WhatsApp safely from Google Play Store or App Store in 2 taps.',
    'Jab WhatsApp "Update WhatsApp" bole to Play Store se safe update karna.',
    [
      'If WhatsApp says "This version became obsolete" or "Update available", tap the green "Download / Update" button on that screen.',
      'Or open Google Play Store (Android) / App Store (iPhone), search "WhatsApp", and tap "Update".',
      'Updating does NOT delete your chats or contacts — everything stays intact!',
    ],
    [
      'Agar screen par "Update WhatsApp" likha aaye, to wahan bane Update button par tap karein.',
      'Ya Play Store (Android) / App Store (iPhone) kholkar "WhatsApp" search karein aur "Update" dabayein.',
      'Update karne se aapki koi chat ya contact delete nahi hota — sab surakshit rehta hai!',
    ],
    'Always update on Wi-Fi if possible so it finishes quickly.',
    'Ghar ke Wi-Fi par update karne se ye kuch hi seconds mein poora ho jaata hai.',
    ['update', 'old version', 'obsolete', 'play store']
  ),
  makeGuide(
    'wa-notif-wifi-data',
    'notifications-phone',
    'Wi-Fi vs. mobile data confusion, and running out of data',
    'Wi-Fi aur Mobile Data mein uljhan ya roz ka internet data khatam ho jana',
    'Know which internet connection your phone is using and save daily mobile data.',
    'Ghar ke Wi-Fi aur SIM ke Mobile Data ko samajhna aur data bachana.',
    [
      'At home, turn ON Wi-Fi (fan-shaped icon) so WhatsApp uses home broadband instead of your SIM’s daily data pack.',
      'Outside home, turn ON Mobile Data (up/down arrows icon) when there is no Wi-Fi.',
      'To stop daily data from finishing fast, turn OFF media auto-download on Mobile Data inside WhatsApp > Settings > Storage and data.',
    ],
    [
      'Ghar par hamesha Wi-Fi (pankhe jaisa nishaan) ON rakhein taaki SIM ka rozana data na kharch ho.',
      'Ghar se bahar nikalne par Mobile Data (upar-neeche teer wala nishaan) ON karein.',
      'Data bachane ke liye WhatsApp Settings > Storage and data mein "When using mobile data" par Auto-download band kar dein.',
    ],
    'When connected to good Wi-Fi, you can watch family photos and video calls without worrying about your daily 1.5 GB limit.',
    'Wi-Fi par aap bina data khatam hone ki chinta ke video call aur photos dekh sakte hain.',
    ['wifi', 'mobile data', 'out of data', 'internet']
  ),

  // 11. Understanding the interface
  makeGuide(
    'wa-ui-small-icons',
    'understanding-interface',
    'Small icons and text with no labels',
    'Bina naam (label) wale chhote icons ka matlab samajh na aana',
    'Quick guide to the most common WhatsApp icons and what each symbol means.',
    'WhatsApp ke sabse zaroori chhote icons ki aasaan pehchan.',
    [
      'Magnifying glass = Search chats or messages.',
      'Paperclip (pin) = Attach a photo from Gallery, Document, or Contact.',
      'Camera = Take a new photo right now.',
      'Microphone = Record a voice message; Three dots = More options menu.',
    ],
    [
      'Magnifying glass (shisha) = Kisi ka naam ya message Search karna.',
      'Paperclip (pin) = Gallery ki photo ya PDF file jodna.',
      'Camera = Nayi photo khinch kar bhejna.',
      'Microphone = Awaaz record karna; 3 dots = Aur settings dekhna.',
    ],
    'You don’t need to memorize all icons — just remember Search, Paperclip, and Camera!',
    'Saare icons yaad karne ki zaroorat nahi — bas Search, Pin aur Camera pehchan lein.',
    ['icons', 'no labels', 'symbols', 'interface']
  ),
  makeGuide(
    'wa-ui-three-dots',
    'understanding-interface',
    'Three-dot menus hiding important options',
    'Kone mein bane 3 dots (⋮) ke andar chhupe zaroori options',
    'Find Settings, Linked Devices, Search, and Mute inside the 3-dot menu.',
    'Upar daayein kone ke 3 dots dabane par kya-kya milta hai.',
    [
      'On Android, three vertical dots (⋮) sit in the top-right corner of almost every WhatsApp screen.',
      'On the main Chats screen, tapping the 3 dots opens "New group", "Linked devices", and "Settings".',
      'Inside a chat, tapping the 3 dots opens "View contact", "Search", "Mute notifications", and "More > Block".',
    ],
    [
      'Android mein upar daayein kone mein 3 khadi bindiyan (⋮) hoti hain.',
      'Chats screen par 3 dots dabane se "Settings", "New group" aur "Linked devices" milta hai.',
      'Kisi ki chat ke andar 3 dots dabane se "Mute", "Search" aur "Block" ke options khulte hain.',
    ],
    'Whenever you cannot find a setting on Android, tap those 3 dots in the top-right corner!',
    'Jab bhi koi setting na mile, to upar daayein kone ke 3 dots par tap karein.',
    ['three dots', 'menu', 'hidden options', 'settings']
  ),
  makeGuide(
    'wa-ui-updates-changes',
    'understanding-interface',
    'Interface changes after updates',
    'App update hone ke baad buttons ki jagah badal jana',
    'Why icons sometimes move from top to bottom after updates and how to find them.',
    'Update ke baad screen thodi alag dikhe to ghabrayein nahi — sab wahin hota hai.',
    [
      'Sometimes WhatsApp moves tabs (Chats, Updates, Communities, Calls) from the top bar to the bottom bar.',
      'The features stay the same — only their button position shifts slightly.',
      'Look along the bottom bar and top bar for the same familiar words: "Chats", "Updates", and "Calls".',
    ],
    [
      'Kabhi-kabhi update ke baad WhatsApp "Chats", "Updates" aur "Calls" ke buttons upar se neeche le aata hai.',
      'Saare kaam bilkul wahi rehte hain — bas button ki jagah thodi badal jaati hai.',
      'Screen ke upar ya neeche "Chats" likha dekhein aur wahin tap karein.',
    ],
    'Take 10 seconds to look at the bottom icons after an update — nothing you saved was lost.',
    'Update se aapki koi chat nahi jaati; bas naye icons ko ek baar dhyan se dekh lein.',
    ['interface changes', 'update', 'moved', 'layout']
  ),
  makeGuide(
    'wa-ui-fear-breaking',
    'understanding-interface',
    'Fear of tapping something and breaking it',
    'Kuch galat dabane se phone ya WhatsApp kharab hone ka dar',
    'Reassurance: you cannot break your phone by exploring WhatsApp menus.',
    'Bharosa rakhein — galat button dabne se aapka phone ya WhatsApp kharab nahi hota.',
    [
      'Nothing inside WhatsApp settings can break your phone permanently.',
      'If a popup asks something you don’t understand, simply tap "Cancel" or press your phone’s Back button.',
      'Before anything major happens (like deleting or logging out), WhatsApp ALWAYS asks a second confirmation question.',
    ],
    [
      'WhatsApp mein koi bhi button dabane se phone kharab nahi hota.',
      'Agar screen par koi aisa box khule jo samajh na aaye, to bas "Cancel" dabayein ya Back button daba dein.',
      'Kisi bhi badi cheez (jaise Delete) se pehle WhatsApp hamesha dobara poochta hai.',
    ],
    'If ever confused, tapping Back (triangle/arrow at bottom) safely returns you step by step.',
    'Uljhan ho to bas Back button dabate jayein — aap wapas sahi jagah aa jayenge.',
    ['fear', 'breaking', 'wrong button', 'tap']
  ),
  makeGuide(
    'wa-ui-back-undo',
    'understanding-interface',
    'Not knowing how to go back or undo',
    'Pichhli screen par wapas (Back) jana ya galti sudharna (Undo) na aana',
    'Use the Back arrow cleanly or undo deleted/sent messages.',
    'Galat screen khulne par wapas aana aur galti sudharna.',
    [
      'Look at the top-left corner inside any chat or Settings screen for the left-pointing Back arrow (←), or press your phone’s bottom Back button to go back one step.',
      'If you typed a wrong word before sending, tap the Backspace (⌫) key on the right side of the keyboard to erase letter by letter.',
      'If you tapped "Delete for me" by mistake, watch the bottom of the screen for 5 seconds — tap the green "Undo" button immediately to bring the message back!',
    ],
    [
      'Pichhli screen par aane ke liye WhatsApp ke sabse upar baayein kone mein bane Back teer (←) par tap karein, ya phone ke sabse neeche bane Back button ko dabayein.',
      'Message bhejne se pehle likhne mein galti ho jaye, to keyboard ke daayein taraf mitane wale Backspace (⌫) button par tap karke akshar hatayein.',
      'Agar galti se "Delete for me" dab jaye, to 5 second ke andar screen ke neeche dikhne wale hare "Undo" button par tap karein — message wapas aa jayega!',
    ],
    'Take it slow — you can always press Back to return to your Chats list.',
    'Hamesha top-left teer (←) se aasaani se Chats list par wapas aa sakte hain.',
    ['go back', 'undo', 'back button', 'mistake']
  ),
  makeGuide(
    'wa-ui-ticks-meaning',
    'understanding-interface',
    'Ticks (single, double, blue) and what they mean',
    'Single tick, double tick aur blue ticks (✓ ✓✓) ka kya matlab hota hai',
    'Understand when your message was sent, delivered, and read.',
    'Message ke neeche dikhne wale teeno tarah ke ticks ka saaf matlab.',
    [
      'One grey tick (✓): Your message left your phone, waiting for the other person’s phone to turn on internet.',
      'Two grey ticks (✓✓): Your message reached the other person’s phone.',
      'Two BLUE ticks (✓✓): The other person opened the chat and saw your message.',
    ],
    [
      'Ek grey tick (✓): Message aapke phone se nikal gaya hai (saamne wale ka net shayad band hai).',
      'Do grey ticks (✓✓): Message saamne wale ke phone par pahunch gaya hai.',
      'Do BLUE ticks (✓✓): Saamne wale ne aapka message kholkar padh liya hai.',
    ],
    'If a little clock icon shows instead of a tick, check your own Wi-Fi or Mobile Data connection.',
    'Agar tick ki jagah chhoti ghadi dikhe, to check karein ki aapka apna internet chalu hai ya nahi.',
    ['ticks', 'blue tick', 'single tick', 'double tick', 'read']
  ),
  makeGuide(
    'wa-ui-emojis-stickers-gifs',
    'understanding-interface',
    'Emojis, stickers, and GIFs sent in confusing ways',
    'Emoji, stickers aur GIFs ka galti se bhej jana ya samajh na aana',
    'Tell emojis, GIFs, and stickers apart and close the emoji panel cleanly.',
    'Emoji box khulne par wapas ABC keyboard par aana aur stickers ko samajhna.',
    [
      'Tapping the Smiley face inside the message box opens Emojis, GIFs (moving clips), and Stickers (big pictures).',
      'To go back to normal ABC typing, tap the tiny Keyboard icon in the same spot where the Smiley face was.',
      'Note: Tapping a Sticker sends it IMMEDIATELY in one tap, whereas Emojis wait until you press Send.',
    ],
    [
      'Message box mein Smiley chehre par tap karne se Emoji, GIF aur Stickers khulte hain.',
      'Wapas ABC keyboard par aane ke liye usi jagah dikhne wale chhote Keyboard icon par tap karein.',
      'Dhyan dein: Sticker par tap karte hi wo TURANT chala jaata hai, jabki Emoji Send dabane par jaate hain.',
    ],
    'If you accidentally send a strange sticker, press and hold it > Delete > "Delete for everyone".',
    'Galti se koi sticker chala jaye to turant dabakar "Delete for everyone" kar dein.',
    ['emoji', 'stickers', 'gifs', 'smiley', 'keyboard']
  ),

  // 12. Emotional and behavioural issues
  makeGuide(
    'wa-emo-fear-wrong',
    'emotional-behavioural',
    'Fear of "doing something wrong"',
    '"Kahin kuch galat na ho jaye" is baat ka dar lagna',
    'Why exploring WhatsApp safely helps build comfort without risk.',
    'Galti hone ke dar ko door karke aatm-vishwas ke saath phone chalana.',
    [
      'Every single person who uses WhatsApp today started by making small mistakes — typos, wrong taps, or accidental calls.',
      'Modern phones are built with safety checks: important deletions ask twice before happening.',
      'Try practicing one simple thing a day (like sending one emoji to a grandchild) until it feels completely natural.',
    ],
    [
      'Aaj jo bhi log tezi se WhatsApp chalate hain, unhone bhi shuruat mein chhoti galtiyon se hi seekha hai.',
      'Koi bhi badi cheez delete hone se pehle phone dobara poochta hai — isliye galti se kuch nahi bigadta.',
      'Roz sirf ek chhoti cheez try karein (jaise parivaar ko ek namaste emoji bhejna) — dheere-dheere sab aasaan lagega.',
    ],
    'Making a small mistake is not failure — it is literally how everyone learns technology!',
    'Chhoti galti seekhne ka hissa hai — bilkul na ghabrayein.',
    ['fear', 'something wrong', 'confidence', 'scared']
  ),
  makeGuide(
    'wa-emo-guilt-family',
    'emotional-behavioural',
    'Guilt about asking family for help repeatedly',
    'Baar-baar parivaar se madad maangne mein hichkichahat ya bura lagna',
    'How Digital Saathi lets you check answers independently anytime you want.',
    'Kisi ko pareshan kiye bina apni marzi se jab chahein Digital Saathi par madad dekhna.',
    [
      'You never need to feel like a burden — technology keeps changing, so even younger people have to look things up.',
      'Bookmark Digital Saathi on your phone so you can check simple steps calmly anytime, day or night, without waiting for anyone.',
      'When you do ask family, try asking them to let YOU tap the screen while they watch once.',
    ],
    [
      'Nayi cheez poochne mein kabhi sharm ya bojh mehsoos na karein — technology roz badalti hai, har kisi ko seekhna padta hai.',
      'Digital Saathi par aap jab chahein, bina kisi ko disturb kiye, apne hisaab se steps padh sakte hain.',
      'Family se poochte samay bolein ki phone aapke haath mein rehne dein aur aapko khud tap karne dein.',
    ],
    'Learning independently with clear steps gives you real freedom!',
    'Khud step padhkar solve karne se alag hi khushi aur azaadi milti hai.',
    ['guilt', 'asking family', 'burden', 'independent']
  ),
  makeGuide(
    'wa-emo-embarrassment-slow',
    'emotional-behavioural',
    'Embarrassment about being slow',
    'Dheere type karne ya samajhne mein sharmindagi mehsoos hona',
    'There is zero rush — take all the time you need.',
    'Aapki apni speed hi sahi speed hai — jaldi karne ki koi zaroorat nahi.',
    [
      'Typing or navigating slowly is completely fine — nobody expects instant replies on WhatsApp.',
      'Use Voice Notes or Keyboard Voice Typing whenever long typing feels slow.',
      'Read instructions calmly on Digital Saathi at your own pace without anyone watching over your shoulder.',
    ],
    [
      'WhatsApp par turant jawab dena zaroori nahi hota — aaram se padhkar aur sochkar likhein.',
      'Lamba likhne mein samay lage to Voice Note ya Keyboard ke Mic se bolkar message bhejein.',
      'Digital Saathi par koi timer nahi hai — aap jitna samay chahein le sakte hain.',
    ],
    'Accuracy and comfort matter much more than typing fast.',
    'Tez chalane se zyada zaroori hai aaram aur sahi samajh.',
    ['embarrassment', 'slow', 'pace', 'rush']
  ),
  makeGuide(
    'wa-emo-giving-up',
    'emotional-behavioural',
    'Giving up after one failed attempt',
    'Ek baar koshish mein na hone par haar maan lena',
    'Why a second calm try usually works.',
    'Pehli baar mein kaam na bane to shant rehkar doosri koshish karna.',
    [
      'Often a button simply wasn’t tapped squarely or internet took 2 seconds to load — it wasn’t your fault.',
      'Close the screen, take one calm breath, and follow Step 1 again slowly.',
      'Check simple basics first: is Wi-Fi/Data ON, and did you tap the exact icon shown?',
    ],
    [
      'Kai baar sirf internet dheema hone ya ungli thodi side lagne se kaam pehli baar mein nahi hota — ismein aapki galti nahi hai.',
      'Ek gehri saans lein, screen band karke fir se Step 1 se aaram se shuru karein.',
      'Bas check karein ki Wi-Fi ya Data ON hai ya nahi.',
    ],
    'Remember how learning to ride a bicycle or cook a new dish took two or three tries — phones are the same!',
    'Har naya hunar 2–3 baar try karne par aata hai — aap zaroor kar lenge.',
    ['giving up', 'failed', 'try again', 'frustrated']
  ),
  makeGuide(
    'wa-emo-forgetting-steps',
    'emotional-behavioural',
    'Forgetting steps between uses',
    'Kuch dino baad istemal karne par steps bhool jana',
    'Keep a simple notebook or save Digital Saathi guides for quick reminders.',
    'Steps bhoolne par aasaan diary ya WhatsApp par note save rakhna.',
    [
      'Nobody remembers steps they only use once a month — that is completely normal.',
      'Keep a small pocket notebook for your top 4 tasks (like sending a photo, joining a video call, or muting a group).',
      'Or use the "Share with Family" button on Digital Saathi to keep a guide saved inside your own chat with yourself or a family member!',
    ],
    [
      'Jo kaam mahine mein ek-do baar hota hai, uske steps bhool jana bilkul normal hai.',
      'Ek chhoti diary mein apne 4 zaroori kaam (photo bhejna, video call, Wi-Fi) likh kar rakh sakte hain.',
      'Aap Digital Saathi ka guide apne hi WhatsApp par save karke kabhi bhi dekh sakte hain.',
    ],
    'Keep Digital Saathi bookmarked on your browser home screen for instant reminders anytime.',
    'Digital Saathi hamesha aapki madad ke liye tayyar hai — jab bhulein tab yahan dekh lein.',
    ['forgetting', 'remember', 'steps', 'notes']
  ),
  makeGuide(
    'wa-emo-one-family-member',
    'emotional-behavioural',
    'Over-reliance on one family member',
    'Sirf parivaar ke ek hi sadasya par poori tarah nirbhar rehna',
    'Build small daily habits so you don’t have to wait on one busy person.',
    'Ek vyakti ke vyast hone par bhi apne chhote kaam khud kar pana.',
    [
      'Waiting for one busy son, daughter, or grandchild can leave you stuck for days over a tiny setting.',
      'Use Digital Saathi’s topic pages whenever you hit a small hurdle so you can solve 80% of issues yourself.',
      'Also share helpful Digital Saathi guides with other family members so everyone knows how to support you patiently.',
    ],
    [
      'Kisi ek vyakti ke office ya kaam mein vyast hone par aapko intezaar na karna pade, iske liye chhoti cheezein khud seekhna bahut madadgar hai.',
      'Digital Saathi par 80% chhoti dikkatein aap khud 2 minute mein hal kar sakte hain.',
      'Parivaar ke baaki logon ko bhi ye website dikhayein taaki sab ek jaise aasaan steps samjha sakein.',
    ],
    'Solving even one issue on your own feels empowering!',
    'Khud ek chhoti problem solve karne se aapko naya aatm-vishwas milega.',
    ['over-reliance', 'one family member', 'self reliant']
  ),
  makeGuide(
    'wa-emo-anxiety-left-out',
    'emotional-behavioural',
    'Anxiety about being left out of family groups',
    'Family groups mein peeche chhoot jane ya baatein na samajhne ki chinta',
    'Stay comfortably connected in family groups without feeling overwhelmed.',
    'Family groups mein aaram se jude rehna aur apni baat kehna.',
    [
      'You don’t have to read all 100 messages in a busy family group — just tap the chat and scroll slowly to see photos and key updates.',
      'You can react to any family photo with a quick Heart or Thumbs-Up (press and hold the photo for 1 second and tap ❤️).',
      'Even sending one short "Good morning" or emoji lets everyone feel your warm presence!',
    ],
    [
      'Family group ke saare 100 messages padhna zaroori nahi — bas aaram se photos aur zaroori baatein dekhein.',
      'Kisi photo par pyar dikhane ke liye us par 1 second ungli rakhkar ❤️ ya 👍 chun sakte hain.',
      'Kabhi-kabhi sirf ek "Good morning" ya 🙏 bhejne se hi parivaar ko aapki maujoodgi mehsoos hoti hai.',
    ],
    'A simple reaction heart takes 1 tap and warms everyone’s day.',
    'Photo par ek ❤️ lagana sabse aasaan tareeka hai bina type kiye jawab dene ka.',
    ['anxiety', 'left out', 'family group', 'connected']
  ),
  makeGuide(
    'wa-emo-feeling-judged',
    'emotional-behavioural',
    'Feeling judged when asking basic questions',
    'Chhote aur basic sawaal poochne par hichkichana ya judge hone ka ehsaas',
    'No question is ever too basic — Digital Saathi is a judgment-free space.',
    'Koi bhi sawaal chhota ya ajeeb nahi hota — yahan aap bejhijhak kuch bhi seekh sakte hain.',
    [
      'Nobody was born knowing what "Wi-Fi", "Archive", or "Two-step verification" means.',
      'Digital Saathi explains every single basic button with full respect and zero judgment.',
      'Take your time, re-read any guide as many times as you like, and celebrate every new skill you learn!',
    ],
    [
      'Duniya mein koi bhi "Wi-Fi" ya "Archive" seekhkar paida nahi hua — har kisi ne kabhi na kabhi pehli baar poocha hai.',
      'Digital Saathi par har chhote se chhote button ko poore samman aur aasaani se samjhaya gaya hai.',
      'Aap ek hi guide ko 10 baar padh sakte hain — koi poochne ya rokne wala nahi hai.',
    ],
    'Curiosity at any age is something to be proud of!',
    'Kisi bhi umar mein naya seekhne ki chahat garv ki baat hai.',
    ['judged', 'basic questions', 'respect', 'confidence']
  ),

  // 13. Practical and physical barriers
  makeGuide(
    'wa-phys-poor-eyesight',
    'practical-physical',
    'Poor eyesight and small text',
    'Kamzor aankhein aur screen par chhote akshar padhne mein dikkat',
    'Make text much bigger inside WhatsApp and across your whole phone.',
    'WhatsApp ke akshar aur poori screen ke font ko bada aur saaf banana.',
    [
      'Inside WhatsApp: tap top-right 3 dots (⋮) > "Settings" > "Chats" > "Font size" and tap "Large".',
      'Across your whole phone: open Phone Settings (gear icon) > "Display" > "Font size & Display size", and drag both sliders to the right.',
      'While reading here on Digital Saathi, you can also tap the "Large (A+)" button in the footer at the bottom of any page!',
    ],
    [
      'WhatsApp ke andar: upar 3 dots (⋮) > "Settings" > "Chats" > "Font size" par tap karein aur "Large" chunein.',
      'Poore phone par: Phone Settings (gear icon) > "Display" > "Font size aur Display size" kholkar dono sliders ko daayein (right) taraf khiskayein.',
      'Digital Saathi ke sabse neeche bane "Bada (A+)" button par tap karke bhi yahan ke akshar bade kiye ja sakte hain!',
    ],
    'Higher screen brightness in well-lit rooms also makes small buttons much easier to spot.',
    'Kamre mein roshni kam ho to phone ki brightness thodi badha lene se saaf dikhta hai.',
    ['eyesight', 'small text', 'font size', 'large', 'vision']
  ),
  makeGuide(
    'wa-phys-shaky-hands',
    'practical-physical',
    'Shaky hands and mis-taps',
    'Haath kaampne ki wajah se galat button dab jana (Mis-taps)',
    'Helpful phone touch settings and steady ways to tap accurately.',
    'Haath hilne par galat tap rokne aur aaram se phone pakadne ke upay.',
    [
      'Hold your phone with both hands (or rest it on a table/cushion) and tap gently with one finger instead of hovering.',
      'Use larger Keyboard height ("Tall") and larger Display size so buttons have wider spaces between them.',
      'Ask family to turn on "Touch and hold delay" (Medium/Long) in Phone Settings > Accessibility so accidental quick brushes are ignored.',
    ],
    [
      'Phone ko dono haathon se ya takiye/table par rakhkar aaram se ek ungli se tap karein.',
      'Keyboard aur Display size bada kar lene se buttons ke beech jagah badh jaati hai.',
      'Phone Settings > Accessibility mein "Touch and hold delay" ko Medium karne se halka chhoone par galat button nahi dabta.',
    ],
    'A soft rubber-tip stylus pen can also make tapping small icons effortless.',
    'Rubber-tip stylus pen se bhi screen par tap karna bahut aasaan ho jaata hai.',
    ['shaky hands', 'mis-tap', 'tremor', 'accessibility']
  ),
  makeGuide(
    'wa-phys-hearing-difficulty',
    'practical-physical',
    'Hearing difficulty on voice and video calls',
    'Voice aur Video calls par awaaz kam ya saaf sunai na dena',
    'Get clearer sound using Speaker mode, Bluetooth hearing aids, or earphones.',
    'Call par saaf aur tez sunne ke liye Speaker, earphones ya volume settings.',
    [
      'During any WhatsApp call, tap the Speaker icon at the bottom so sound comes out loud and clear.',
      'Press the Volume Up button on the side of the phone while on the call until it reaches maximum.',
      'If background noise makes it hard to hear, use wired earphones or Bluetooth hearing aids/earbuds, and sit in a quiet room.',
    ],
    [
      'Call chalu hone par neeche Speaker icon dabayein taaki awaaz tez aur saaf aaye.',
      'Call ke dauran side wala Volume Up button dabakar awaaz poori tez kar lein.',
      'Shant kamre mein baithein ya earphones/hearing device ka istemal karein — awaaz aur bhi saaf aayegi.',
    ],
    'Ask the caller to speak slightly slower and hold their phone close to their mouth.',
    'Saamne wale se pyaar se kahein ki thoda dheere aur saaf bolein.',
    ['hearing', 'hard of hearing', 'loud', 'speaker', 'call volume']
  ),
  makeGuide(
    'wa-phys-old-phone-lag',
    'practical-physical',
    'Cheap or old phones that lag or hang',
    'Purana ya sasta phone hone se WhatsApp atakna ya hang hona',
    'Keep older phones running smoothly by clearing space and closing extra apps.',
    'Purane phone mein WhatsApp bina atke chale, iske liye 3 aasaan aadat.',
    [
      'Close unused background apps regularly using the Square/Recent Apps button at the bottom of your screen.',
      'Clear old WhatsApp forward videos via Settings > Storage and data > Manage storage so the phone has at least 2 GB free space.',
      'Restart your phone once every few days so it stays fresh and responsive.',
    ],
    [
      'Neeche chaukore (Recent Apps) button se peeche khule hue faltu apps band karte rahein.',
      'WhatsApp > Manage storage se purane bhaari videos saaf karein taaki phone mein thodi jagah khali rahe.',
      'Har kuch din mein phone ko ek baar Restart zaroor karein.',
    ],
    'Be patient for 2–3 seconds after tapping an icon on an older phone instead of tapping five times rapidly.',
    'Ek baar tap karke 2 second rukein — baar-baar jaldi dabane se purana phone aur atak jaata hai.',
    ['old phone', 'lag', 'hang', 'slow', 'freeze']
  ),
  makeGuide(
    'wa-phys-language-barrier',
    'practical-physical',
    'Language barrier, since many menus and instructions are in English',
    'Angrezi (English) menus ki wajah se WhatsApp samajhne mein dikkat',
    'Switch WhatsApp’s own menus into Hindi or your preferred regional language!',
    'Poore WhatsApp app ke menus ko Hindi (ya apni bhasha) mein badalna.',
    [
      'Open WhatsApp, tap the top-right 3 dots (⋮) > "Settings" > scroll down and tap "App language".',
      'Scroll through the list and tap "हिन्दी (Hindi)" or your preferred Indian language (Marathi, Gujarati, Tamil, Bengali, etc.).',
      'Wait 1 second — all WhatsApp menus, settings, and button labels immediately switch to your chosen language!',
    ],
    [
      'WhatsApp kholein, upar 3 dots (⋮) > "Settings" par tap karein aur neeche scroll karke "App language" kholein.',
      'List mein "हिन्दी (Hindi)" ya apni pasand ki bhasha (Gujarati, Marathi, Bengali, Tamil aadi) par tap karein.',
      '1 second mein poore WhatsApp ke sabhi menus aur buttons aapki bhasha mein badal jayenge!',
    ],
    'If you prefer Hinglish (simple Hindi in English letters), keep Digital Saathi’s top toggle on "Hinglish"!',
    'WhatsApp ke andar Hindi aur Digital Saathi par "Hinglish" dono saath mein bahut madad karte hain.',
    ['language barrier', 'hindi app', 'english', 'app language']
  ),
  makeGuide(
    'wa-phys-shared-phone',
    'practical-physical',
    'Shared phones, or a phone controlled by family',
    'Ghar ka shared phone ya parivaar dwara control kiya jaane wala phone',
    'Simple privacy tips when a phone is shared between family members.',
    'Jab ek hi phone ghar ke ek se zyada log chalate hon to apni baatein kaise sambhalein.',
    [
      'Avoid keeping sensitive bank passwords or private OTP messages saved openly in chats on a shared phone.',
      'Never feel shy to ask a family member to explain why a setting or parental/family control was enabled.',
      'If you want privacy on a specific chat, you can use Chat Lock (open chat > tap name > "Chat lock") with a PIN or fingerprint.',
    ],
    [
      'Shared phone par bank passwords ya zaroori details chats mein likh kar na chhodein.',
      'Agar phone mein family ne koi setting lagayi hai, to unse aaram se pooch lein ki wo kaise kaam karti hai.',
      'Apni kisi khaas chat par tala lagane ke liye chat ke naam par tap karke "Chat lock" bhi istemal kar sakte hain.',
    ],
    'Clear communication with family keeps shared devices safe and comfortable for everyone.',
    'Parivaar se khulkar baat karne se shared phone chalana sabke liye aasaan aur surakshit rehta hai.',
    ['shared phone', 'controlled', 'family phone', 'chat lock']
  ),
];
