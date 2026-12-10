import phoneAppsHome from '../assets/wa-screenshots/phone-apps-home.jpg';
import { getLanguageMeta } from '../utils/i18n';
import waChatsHome from '../assets/wa-screenshots/wa-chats-home.jpg';
import waThreeDotsMenu from '../assets/wa-screenshots/wa-three-dots-menu.jpg';
import waSettingsProfile from '../assets/wa-screenshots/wa-settings-profile.jpg';
import waSettingsAccount from '../assets/wa-screenshots/wa-settings-account.jpg';
import waSettingsMore from '../assets/wa-screenshots/wa-settings-more.jpg';
import waChatKeyboard from '../assets/wa-screenshots/wa-chat-keyboard.jpg';
import waMessageActions from '../assets/wa-screenshots/wa-message-actions.jpg';

export const PROVIDED_ASSETS = {
  'phone-apps-home.jpg': phoneAppsHome,
  'wa-chats-home.jpg': waChatsHome,
  'wa-three-dots-menu.jpg': waThreeDotsMenu,
  'wa-settings-profile.jpg': waSettingsProfile,
  'wa-settings-account.jpg': waSettingsAccount,
  'wa-settings-more.jpg': waSettingsMore,
  'wa-chat-keyboard.jpg': waChatKeyboard,
  'wa-message-actions.jpg': waMessageActions,
};

function provided(filename, alt, headingHi, headingEn, noteHi, noteEn) {
  return {
    filename,
    imagePath: PROVIDED_ASSETS[filename],
    alt,
    heading: { hinglish: headingHi, en: headingEn },
    note: noteHi || noteEn ? { hinglish: noteHi, en: noteEn } : null,
  };
}

function missing(_unusedName, headingHi, headingEn, noteHi, noteEn) {
  return {
    filename: null,
    imagePath: null,
    heading: { hinglish: headingHi, en: headingEn },
    note: noteHi || noteEn ? { hinglish: noteHi, en: noteEn } : null,
  };
}

/**
 * Explicit per-guide, per-step media mapping.
 * Rule: Never reuse the same image filename for multiple steps within a guide.
 */
export const STEP_MEDIA_MAP = {
  // Featured guides
  'whatsapp-photo': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats list screen',
      'Vyakti ki chat kholein',
      'Open the person’s chat'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat input bar showing Camera and Paperclip icons',
      'Camera ya Paperclip dabayein',
      'Tap Camera or Paperclip'
    ),
    missing(
      'wa-gallery-photo-picker.jpg',
      'Gallery se photo chunein',
      'Select photo from Gallery'
    ),
    missing(
      'wa-photo-preview-send.jpg',
      'Hara Send button dabayein',
      'Tap the green Send arrow'
    ),
  ],

  // 1. Getting started
  'wa-gs-install-otp': [
    provided(
      'phone-apps-home.jpg',
      'Phone home screen showing Play Store icon',
      'Play Store kholein',
      'Open Play Store'
    ),
    missing(
      'wa-playstore-install.jpg',
      'WhatsApp install karein',
      'Install and open WhatsApp'
    ),
    missing(
      'wa-enter-phone-number.jpg',
      'Mobile number daalein',
      'Enter your 10-digit number'
    ),
    missing(
      'wa-enter-otp-code.jpg',
      '6-digit OTP code bharein',
      'Enter the 6-digit SMS OTP'
    ),
  ],
  'wa-gs-number-contact-profile': [
    missing(
      'phone-sim-number-info.jpg',
      'Phone number (SIM)',
      'Your SIM Phone Number'
    ),
    provided(
      'phone-apps-home.jpg',
      'Phone screen highlighting Contacts app',
      'Saved Contact',
      'Saved Contact'
    ),
    provided(
      'wa-settings-profile.jpg',
      'WhatsApp profile header showing Sunita Aunty photo and name',
      'WhatsApp Profile',
      'Your WhatsApp Profile'
    ),
  ],
  'wa-gs-profile-photo-name': [
    provided(
      'wa-three-dots-menu.jpg',
      'WhatsApp 3-dot menu open showing Settings',
      '3-dot menu se Settings kholein',
      'Open Settings from 3-dot menu'
    ),
    provided(
      'wa-settings-profile.jpg',
      'WhatsApp Settings profile header',
      'Apne naam ya photo par tap karein',
      'Tap your name or profile circle'
    ),
    missing(
      'wa-profile-camera-picker.jpg',
      'Camera icon se photo chunein',
      'Choose photo with Camera icon'
    ),
    missing(
      'wa-profile-name-editor.jpg',
      'Pencil se apna naam likhein',
      'Edit your name with Pencil icon'
    ),
  ],
  'wa-gs-backup-restore': [
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Chats (Chat history, backup)',
      'Settings mein Chats kholein',
      'Open Chats in Settings'
    ),
    missing(
      'wa-chat-backup-button.jpg',
      'Google account aur Back up button',
      'Check account and tap Back up'
    ),
    missing(
      'wa-chat-backup-progress.jpg',
      '100% backup poora hone dein',
      'Wait for 100% backup on Wi-Fi'
    ),
    missing(
      'wa-new-phone-restore.jpg',
      'Naye phone par Restore dabayein',
      'Tap Restore on your new phone'
    ),
  ],
  'wa-gs-find-app-icon': [
    provided(
      'phone-apps-home.jpg',
      'Phone home screen showing green WhatsApp icon at top-left',
      'Hara WhatsApp icon pehchanein',
      'Spot the green WhatsApp icon'
    ),
    missing(
      'phone-drag-icon-home.jpg',
      'Icon ko Home Screen par layein',
      'Drag icon to your Home Screen'
    ),
    missing(
      'phone-bottom-dock-whatsapp.jpg',
      'Neeche wali line mein set karein',
      'Place it in the easy bottom row'
    ),
  ],

  // 2. Finding and managing chats
  'wa-chat-search-person': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats screen with top Search bar',
      'Chats screen par Search dekhein',
      'Stay on the Chats screen'
    ),
    missing(
      'wa-search-bar-focused.jpg',
      'Upar Search bar par tap karein',
      'Tap the top Search bar'
    ),
    missing(
      'wa-search-typing-name.jpg',
      'Vyakti ke naam ke akshar likhein',
      'Type first 3–4 letters of the name'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Opened WhatsApp chat screen',
      'Naam par tap karke chat kholein',
      'Tap the name to open the chat'
    ),
  ],
  'wa-chat-new-save-contact': [
    provided(
      'phone-apps-home.jpg',
      'Phone home screen showing Contacts icon',
      'Contacts app mein number save karein',
      'Save number in Contacts app'
    ),
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats list showing green New Chat button',
      'Hara New Chat (+) button dabayein',
      'Tap the green New Chat button'
    ),
    missing(
      'wa-select-saved-contact.jpg',
      'Save kiya hua naam chunein',
      'Tap the saved name to chat'
    ),
  ],
  'wa-chat-tabs-confusion': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats tab active on bottom bar',
      'Chats: Sabhi conversations',
      'Chats: All your conversations'
    ),
    missing(
      'wa-updates-status-tab.jpg',
      'Updates: 24 ghante wale Status',
      'Updates: 24-hour Status posts'
    ),
    missing(
      'wa-communities-tab.jpg',
      'Communities: Jude hue groups',
      'Communities: Grouped family/local chats'
    ),
    missing(
      'wa-calls-tab-list.jpg',
      'Calls: Voice aur Video call list',
      'Calls: Recent voice and video calls'
    ),
  ],
  'wa-chat-archived-deleted': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats screen showing Archived row at top',
      'Archived folder check karein',
      'Look for the Archived folder'
    ),
    missing(
      'wa-unarchive-chat-action.jpg',
      'Chat dabakar Unarchive karein',
      'Hold chat and tap Unarchive'
    ),
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Chats (Chat history, backup)',
      'Delete chat ke liye Backup dekhein',
      'Check Chat backup for deleted chats'
    ),
  ],
  'wa-chat-mute-leave-groups': [
    missing(
      'wa-group-mute-notifications.jpg',
      'Group Info mein Mute dabayein',
      'Mute noisy group notifications'
    ),
    missing(
      'wa-group-muted-badge.jpg',
      'Bina ghanti ke messages padhein',
      'Read messages quietly anytime'
    ),
    missing(
      'wa-group-exit-button.jpg',
      'Group Info mein Exit group dabayein',
      'Tap Exit group at the bottom'
    ),
  ],
  'wa-chat-strangers-groups': [
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings highlighting Privacy',
      'Settings > Privacy kholein',
      'Open Settings > Privacy'
    ),
    missing(
      'wa-privacy-groups-mycontacts.jpg',
      'Groups mein My contacts chunein',
      'Set Groups to My contacts'
    ),
    missing(
      'wa-unknown-group-exit-report.jpg',
      'Anjaan group se Exit aur Report karein',
      'Exit and Report unknown groups'
    ),
  ],

  // 3. Typing and keyboard
  'wa-type-small-keys': [
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat with keyboard visible',
      'Message box tap karke keyboard kholein',
      'Tap message box to open keyboard'
    ),
    missing(
      'kb-settings-preferences.jpg',
      'Keyboard Settings > Preferences kholein',
      'Open Keyboard Settings > Preferences'
    ),
    missing(
      'kb-height-tall-option.jpg',
      'Keyboard height Tall chunein',
      'Choose Tall or Extra tall height'
    ),
  ],
  'wa-type-hindi-english': [
    missing(
      'kb-languages-menu.jpg',
      'Keyboard Gear > Languages kholein',
      'Open Keyboard Gear > Languages'
    ),
    missing(
      'kb-add-hindi-keyboard.jpg',
      'Add keyboard se Hindi chunein',
      'Add Hindi / Hinglish keyboard'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Keyboard showing English(India) spacebar',
      'Spacebar dabakar bhasha badlein',
      'Hold Spacebar or tap Globe to switch'
    ),
  ],
  'wa-type-autocorrect': [
    missing(
      'kb-gear-icon-bar.jpg',
      'Keyboard par Gear icon dabayein',
      'Tap Gear icon on keyboard'
    ),
    missing(
      'kb-text-correction-menu.jpg',
      'Text correction option chunein',
      'Tap Text correction'
    ),
    missing(
      'kb-autocorrect-toggle-off.jpg',
      'Auto-correction OFF kar dein',
      'Switch Auto-correction OFF'
    ),
  ],
  'wa-type-voice-typing': [
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat screen where user taps the message input field',
      'Message input box par tap karein',
      'Tap the message input field'
    ),
    missing(
      'kb-voice-typing-mic-highlighted.jpg',
      'Keyboard ke upar wala Mic dabayein',
      'Locate the keyboard microphone icon'
    ),
    missing(
      'wa-input-dictated-text-visible.jpg',
      'Bolkar likha message check karein',
      'Check dictated text before sending'
    ),
  ],
  'wa-type-half-written': [
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat bar showing message box and Send button position',
      'Angootha Send button se door rakhein',
      'Keep thumb away from Send arrow'
    ),
    provided(
      'wa-message-actions.jpg',
      'Long-pressed WhatsApp message showing top action bar',
      'Bheje hue message par dabakar rakhein',
      'Press and hold the sent message'
    ),
    missing(
      'wa-message-edit-delete-menu.jpg',
      '3 dots se Edit ya Delete > Delete for everyone chunein',
      'Edit via 3 dots or Delete for everyone'
    ),
  ],

  // 4. Voice notes
  'wa-vn-tap-or-hold': [
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat showing green Microphone icon at bottom-right',
      'Hara Microphone button dekhein',
      'Spot the green Microphone circle'
    ),
    missing(
      'wa-mic-press-and-hold.jpg',
      'Mic par ungli dabakar rakhein',
      'Press and HOLD the Microphone'
    ),
    missing(
      'wa-mic-release-to-send.jpg',
      'Bolne ke baad ungli hatayein',
      'Speak, then lift finger to send'
    ),
  ],
  'wa-vn-blank-cutoff': [
    missing(
      'wa-mic-hold-1-sec.jpg',
      'Aakhiri shabd ke baad 1 sec rukein',
      'Keep holding 1 second after speaking'
    ),
    missing(
      'wa-mic-red-timer.jpg',
      'Laal timer (0:01...) chalta dekhein',
      'Watch the red timer counting'
    ),
    provided(
      'wa-message-actions.jpg',
      'Long-pressed message showing Delete trash icon at top',
      'Adhoora note Delete for everyone karein',
      'Hold note and Delete for everyone'
    ),
  ],
  'wa-vn-slide-cancel-lock': [
    missing(
      'wa-vn-slide-left-cancel.jpg',
      'Baayein (LEFT) slide karke cancel karein',
      'Slide LEFT to cancel without sending'
    ),
    missing(
      'wa-vn-slide-up-lock.jpg',
      'Upar (UP) Lock par khiskayein',
      'Slide UP to the Lock icon'
    ),
    missing(
      'wa-vn-locked-send-trash.jpg',
      'Aaram se bolkar Send ya Trash dabayein',
      'Speak hands-free, then tap Send or Trash'
    ),
  ],
  'wa-vn-speaker-public': [
    missing(
      'wa-vn-play-button.jpg',
      'Play dabane par speaker par chalta hai',
      'Voice notes default to loud speaker'
    ),
    missing(
      'wa-vn-raise-to-ear.jpg',
      'Phone ko turant kaan se lagayein',
      'Raise phone directly to your ear'
    ),
    missing(
      'wa-vn-earpiece-active.jpg',
      'Awaaz apne aap private ho jayegi',
      'Sound switches to quiet earpiece'
    ),
  ],
  'wa-vn-not-hearing': [
    missing(
      'phone-side-volume-up.jpg',
      'Chalte samay Volume Up dabayein',
      'Press Volume Up while note plays'
    ),
    missing(
      'phone-top-sensor-clear.jpg',
      'Upar ke sensor par haath na rakhein',
      'Keep top screen sensor uncovered'
    ),
    missing(
      'phone-bluetooth-check.jpg',
      'Bluetooth connection check karein',
      'Check if Bluetooth earphones are connected'
    ),
  ],
  'wa-vn-speed-replay': [
    missing(
      'wa-vn-drag-dot-replay.jpg',
      'Dot ko baayein khiskakar dubara sunein',
      'Drag playback dot left to replay'
    ),
    missing(
      'wa-vn-speed-badge-2x.jpg',
      '1.5x ya 2x badge par tap karein',
      'Tap the 1.5x / 2x speed badge'
    ),
    missing(
      'wa-vn-speed-badge-1x.jpg',
      '1x par set karke normal sunein',
      'Set speed back to normal 1x'
    ),
  ],

  // 5. Calls and video calls
  'wa-call-voice-vs-video': [
    provided(
      'wa-chat-keyboard.jpg',
      'Chat top bar showing Video Camera and Telephone icons',
      'Upar daayein Call icons dekhein',
      'Check top-right corner icons'
    ),
    missing(
      'wa-video-call-icon-zoom.jpg',
      'Camera icon = Video Call',
      'Video Camera = Video Call'
    ),
    missing(
      'wa-voice-call-icon-zoom.jpg',
      'Telephone icon = Voice Call',
      'Telephone = Voice Call (audio only)'
    ),
  ],
  'wa-call-answer-locked': [
    missing(
      'wa-locked-call-screen.jpg',
      'Lock screen par hara Phone button',
      'Look for the green Phone button'
    ),
    missing(
      'wa-locked-call-swipe-up.jpg',
      'Hara button UPAR (swipe up) karein',
      'Swipe UP on the green Phone button'
    ),
    missing(
      'wa-unlocked-call-accept.jpg',
      'Screen khuli ho to Accept dabayein',
      'Or tap green Accept when unlocked'
    ),
  ],
  'wa-call-missed-silent': [
    missing(
      'phone-quick-settings-dnd.jpg',
      'Silent / Do Not Disturb band karein',
      'Turn OFF Silent and Do Not Disturb'
    ),
    missing(
      'phone-ring-volume-slider.jpg',
      'Ring volume poora badhayein',
      'Raise the Ring volume slider'
    ),
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Notifications option',
      'Call notifications ON rakhein',
      'Keep Call notifications ON'
    ),
  ],
  'wa-call-camera-flip': [
    missing(
      'wa-video-call-tap-screen.jpg',
      'Buttons dekhne ke liye screen tap karein',
      'Tap screen to show call controls'
    ),
    missing(
      'wa-video-call-flip-icon.jpg',
      'Camera Flip icon dabayein',
      'Tap Flip Camera (curved arrows)'
    ),
    missing(
      'wa-video-call-front-back.jpg',
      'Front ya Back camera chunein',
      'Switches between front and back camera'
    ),
  ],
  'wa-call-muted-accident': [
    missing(
      'wa-call-bottom-controls.jpg',
      'Neeche Microphone icon dekhein',
      'Check bottom Microphone icon'
    ),
    missing(
      'wa-call-muted-slash-icon.jpg',
      'Kati hui line = Mic Mute hai',
      'Slash line means Mic is MUTED'
    ),
    missing(
      'wa-call-unmuted-active.jpg',
      'Ek tap karke Mute hatayein',
      'Tap once to unmute immediately'
    ),
  ],
  'wa-call-poor-connection': [
    missing(
      'wa-video-call-reconnecting.jpg',
      'Wi-Fi router ya khidki ke paas jayein',
      'Move closer to Wi-Fi or a window'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Chat top bar showing Telephone icon for Voice call fallback',
      'Video ruke to Voice Call karein',
      'Switch to Voice Call on slow signal'
    ),
    missing(
      'home-wifi-heavy-downloads.jpg',
      'Call par bhaari downloads rokein',
      'Pause heavy downloads on Wi-Fi'
    ),
  ],

  // 6. Photos, videos, and files
  'wa-media-wrong-photo-person': [
    missing(
      'wa-photo-recipient-name.jpg',
      'Bhejne se pehle naam check karein',
      'Verify recipient name before Send'
    ),
    provided(
      'wa-message-actions.jpg',
      'Long-pressed photo showing Delete trash icon at top',
      'Galat photo par 2 second dabayein',
      'Hold wrong photo for 2 seconds'
    ),
    missing(
      'wa-delete-for-everyone-popup.jpg',
      '"Delete for everyone" chunein',
      'Choose "Delete for everyone"'
    ),
  ],
  'wa-media-gallery-vs-camera': [
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat bar showing Camera and Paperclip icons',
      'Camera (nayi) vs Pin (Gallery)',
      'Camera (new) vs Paperclip (Gallery)'
    ),
    missing(
      'wa-attach-menu-gallery.jpg',
      'Gallery / Photos chunein',
      'Tap Paperclip > Gallery / Photos'
    ),
    missing(
      'wa-photo-send-arrow.jpg',
      'Photo tap karke Send dabayein',
      'Select photo and tap green Send'
    ),
  ],
  'wa-media-blurry-compressed': [
    missing(
      'wa-gallery-pick-blurry-fix.jpg',
      'Gallery se photo chunein',
      'Select your photo from Gallery'
    ),
    missing(
      'wa-photo-top-hd-button.jpg',
      'Upar bane "HD" button par tap karein',
      'Tap the "HD" icon at the top'
    ),
    missing(
      'wa-photo-hd-quality-select.jpg',
      '"HD quality" chunkar Send karein',
      'Choose "HD quality" and press Send'
    ),
  ],
  'wa-media-storage-full': [
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Storage and data option',
      'Settings > Storage and data kholein',
      'Open Settings > Storage and data'
    ),
    missing(
      'wa-manage-storage-5mb.jpg',
      '"Larger than 5 MB" par tap karein',
      'Tap "Larger than 5 MB"'
    ),
    missing(
      'wa-delete-large-videos.jpg',
      'Purane bhaari videos Delete karein',
      'Select unwanted videos and Delete'
    ),
  ],
  'wa-media-save-photos': [
    missing(
      'wa-chat-photo-download-arrow.jpg',
      'Photo par download teer dabayein',
      'Tap download arrow on the photo'
    ),
    provided(
      'phone-apps-home.jpg',
      'Phone home screen highlighting Gallery icon',
      'Phone Gallery mein dekhein',
      'Find it under "WhatsApp Images" in Gallery'
    ),
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Chats option',
      'Chats > Media visibility ON rakhein',
      'Turn ON Chats > Media visibility'
    ),
  ],
  'wa-media-open-pdfs': [
    missing(
      'wa-chat-pdf-download.jpg',
      'PDF box par download dabayein',
      'Tap download arrow on the PDF'
    ),
    missing(
      'wa-chat-pdf-tap-open.jpg',
      'Download hone par PDF par tap karein',
      'Tap the downloaded PDF box'
    ),
    missing(
      'phone-open-with-pdf-viewer.jpg',
      'Drive PDF Viewer / Files chunein',
      'Choose Drive PDF Viewer or Files'
    ),
  ],
  'wa-media-auto-download': [
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Storage and data',
      'Settings > Storage and data kholein',
      'Open Settings > Storage and data'
    ),
    missing(
      'wa-autodownload-mobile-data.jpg',
      'Mobile Data par sabhi ticks hatayein',
      'Untick Photos/Videos under Mobile Data'
    ),
    missing(
      'wa-autodownload-wifi-optional.jpg',
      'Zaroorat ho to Wi-Fi ticks bhi hatayein',
      'Optionally untick under Wi-Fi too'
    ),
  ],

  // 7. Forwarded messages & misinformation
  'wa-fwd-check-truth': [
    missing(
      'wa-pause-before-forward.jpg',
      'Forward karne se pehle 10 sec rukein',
      'Pause 10 seconds before forwarding'
    ),
    missing(
      'wa-shocking-rumor-example.jpg',
      'Darane wale messages par shaq karein',
      'Be cautious of shocking or urgent alerts'
    ),
    missing(
      'wa-verify-google-family.jpg',
      'Parivaar ya trusted news se confirm karein',
      'Verify with family or trusted news'
    ),
  ],
  'wa-fwd-chain-health-rumors': [
    missing(
      'wa-health-rumor-doctor-first.jpg',
      'Ilaaj ke liye doctor se poochein',
      'Never change medicine from forwards'
    ),
    missing(
      'wa-chain-10-people-fake.jpg',
      '"10 logon ko bhejein" bilkul fake hai',
      '"Forward to 10 people" chains are fake'
    ),
    provided(
      'wa-message-actions.jpg',
      'Long-pressed message showing Delete trash icon at top',
      'Aise messages seedha Delete karein',
      'Delete fake chain messages calmly'
    ),
  ],
  'wa-fwd-looks-official': [
    missing(
      'wa-fake-official-logo-warning.jpg',
      'Nakli logo se dhokha na khayein',
      'Anyone can add a bank or govt logo'
    ),
    missing(
      'wa-check-spelling-strange-links.jpg',
      'Galat spelling aur ajeeb link dekhein',
      'Spot spelling errors & strange links'
    ),
    missing(
      'wa-official-gov-in-branch.jpg',
      'Asli branch ya .gov.in check karein',
      'Verify on official .gov.in or at branch'
    ),
  ],
  'wa-fwd-many-times': [
    missing(
      'wa-single-arrow-forwarded.jpg',
      'Ek teer = Forwarded',
      'Single arrow = "Forwarded"'
    ),
    missing(
      'wa-double-arrow-forwarded-many.jpg',
      'Do teer = Forwarded many times',
      'Two arrows = "Forwarded many times"'
    ),
    missing(
      'wa-viral-rumor-caution.jpg',
      'Double-teer par savdhaan rahein',
      'Treat double-arrow forwards cautiously'
    ),
  ],

  // 8. Scams and safety
  'wa-scam-kyc-lottery-bill': [
    missing(
      'wa-scam-electricity-kyc-msg.jpg',
      'Bijli katne / KYC dhamki se na darein',
      'Ignore panic KYC or power-cut threats'
    ),
    missing(
      'wa-scam-lottery-prize-msg.jpg',
      'Bina hissa liye lottery fake hoti hai',
      'Unrequested lottery/job wins are fake'
    ),
    missing(
      'wa-scam-never-call-inside-msg.jpg',
      'Message ke andar diye number par call na karein',
      'Never call numbers inside scam messages'
    ),
  ],
  'wa-scam-impersonation': [
    missing(
      'wa-scam-hi-mum-new-number.jpg',
      '"Mera naya number hai" message par rukein',
      'Pause on "Hi Mum/Dad, new number" messages'
    ),
    missing(
      'wa-scam-no-money-new-number.jpg',
      'Naye number par paise na bhejein',
      'Do NOT send money on the new number'
    ),
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats list to find and call old saved contact',
      'Purane saved number par call karein',
      'Call their OLD saved number directly'
    ),
  ],
  'wa-scam-suspicious-links': [
    missing(
      'wa-scam-bitly-xyz-links.jpg',
      'Anjaan saste offers wale links pehchanein',
      'Recognize risky bit.ly or .xyz links'
    ),
    missing(
      'wa-scam-dont-tap-blue-link.jpg',
      'Anjaan neele link par tap na karein',
      'Do not tap links from unknown numbers'
    ),
    missing(
      'wa-scam-close-browser-tab.jpg',
      'Galti se khul jaye to turant band karein',
      'Close tab immediately if tapped by mistake'
    ),
  ],
  'wa-scam-sharing-otps': [
    provided(
      'phone-apps-home.jpg',
      'Phone screen showing Messages app where SMS OTPs arrive',
      'SMS OTP bank/WhatsApp ki chaabi hai',
      'An SMS OTP is your account key'
    ),
    missing(
      'wa-scam-6digit-mistake-trap.jpg',
      '"Galti se OTP gaya" bahana fraud hai',
      'Ignore "I sent you a code by mistake"'
    ),
    missing(
      'wa-scam-never-share-otp-rule.jpg',
      'Bank ya police kabhi OTP nahi maangte',
      'Banks and support NEVER ask for OTP'
    ),
  ],
  'wa-scam-unknown-video-calls': [
    missing(
      'wa-unknown-foreign-video-call.jpg',
      'Anjaan video call kabhi na uthayein',
      'Never answer unknown video calls'
    ),
    missing(
      'wa-end-call-and-block.jpg',
      'Turant kaat kar number Block karein',
      'Hang up immediately and Block'
    ),
    missing(
      'wa-cyber-helpline-1930.jpg',
      'Paise na dein — 1930 aur family ko batayein',
      'Never pay — tell family & call 1930'
    ),
  ],
  'wa-scam-fake-customer-care': [
    missing(
      'wa-google-fake-helpline-warning.jpg',
      'Google ke anjaan numbers par bharosa na karein',
      'Beware fake helplines on search/social'
    ),
    missing(
      'wa-bank-passbook-official-number.jpg',
      'Passbook ya ATM card ke peeche dekhein',
      'Use numbers from bank card or passbook'
    ),
    missing(
      'wa-no-anydesk-screen-share.jpg',
      'AnyDesk ya TeamViewer install na karein',
      'Never install screen-sharing apps'
    ),
  ],
  'wa-scam-block-report': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats screen to open unknown chat',
      'Us anjaan number ki chat kholein',
      'Open the chat of the unknown number'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Inside chat header showing top contact bar',
      'Sabse upar number par tap karein',
      'Tap the number/name at the very top'
    ),
    missing(
      'wa-contact-info-block-report.jpg',
      'Neeche Block ya Report and block dabayein',
      'Scroll down and tap Block / Report'
    ),
  ],

  // 9. Privacy and settings
  'wa-priv-photo-status-lastseen': [
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Privacy option',
      'Settings > Privacy kholein',
      'Open Settings > Privacy'
    ),
    missing(
      'wa-privacy-menu-items.jpg',
      'Last seen, Profile photo aur About kholein',
      'Tap Last seen, Profile photo, and About'
    ),
    missing(
      'wa-privacy-select-my-contacts.jpg',
      'My contacts option chunein',
      'Select "My contacts" instead of Everyone'
    ),
  ],
  'wa-priv-unknown-groups': [
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Privacy',
      'Settings > Privacy > Groups kholein',
      'Go to Settings > Privacy > Groups'
    ),
    missing(
      'wa-privacy-groups-select.jpg',
      '"My contacts" chunein',
      'Select "My contacts"'
    ),
    missing(
      'wa-privacy-groups-invite-only.jpg',
      'Anjaan log seedha add nahi kar payenge',
      'Strangers can no longer add you directly'
    ),
  ],
  'wa-priv-strangers-messaging': [
    missing(
      'wa-stranger-chat-caution.jpg',
      'Pehchan ke bina jawab na dein',
      'Do not reply without verifying identity'
    ),
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Privacy',
      'Privacy > Calls > Silence unknown callers',
      'Turn ON Silence unknown callers'
    ),
    missing(
      'wa-stranger-banner-block.jpg',
      'Upar dikhne wale Block button ko dabayein',
      'Tap Block on the top warning banner'
    ),
  ],
  'wa-priv-accidental-location': [
    missing(
      'wa-live-location-stop-sharing.jpg',
      'Map ke neeche "Stop sharing" dabayein',
      'Tap "Stop sharing" below the map'
    ),
    provided(
      'wa-message-actions.jpg',
      'Long-pressed message showing Delete trash icon at top',
      'Static pin ko Delete for everyone karein',
      'Hold static pin & Delete for everyone'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Chat bar highlighting Paperclip position',
      'Pin dabate samay Location se bachein',
      'Avoid tapping Location inside Paperclip'
    ),
  ],
  'wa-priv-two-step': [
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Account option',
      'Settings > Account kholein',
      'Open Settings > Account'
    ),
    missing(
      'wa-two-step-turn-on-pin.jpg',
      '6-digit PIN set karke diary mein likhein',
      'Turn on and enter a 6-digit PIN'
    ),
    missing(
      'wa-two-step-email-recovery.jpg',
      'Recovery ke liye email jodein',
      'Optionally add your email address'
    ),
  ],
  'wa-priv-hacking-fears': [
    missing(
      'wa-fake-hacked-forward-ignore.jpg',
      'Jhoothe hacking forwards ko ignore karein',
      'Ignore fake "WhatsApp hacked" forwards'
    ),
    provided(
      'wa-three-dots-menu.jpg',
      'WhatsApp 3-dot menu showing Linked devices',
      '3 dots > Linked devices kholein',
      'Tap 3 dots > Linked devices'
    ),
    missing(
      'wa-linked-devices-logout.jpg',
      'Anjaan device par Log out dabayein',
      'Tap unknown devices and Log out'
    ),
  ],

  // 10. Notifications and phone problems
  'wa-notif-missing-or-many': [
    missing(
      'phone-apps-whatsapp-notifications.jpg',
      'Phone Settings mein Notifications ON karein',
      'Enable Show notifications in Phone Settings'
    ),
    missing(
      'wa-mute-busy-groups-always.jpg',
      'Shor wale groups ko Mute karein',
      'Mute noisy groups (Always)'
    ),
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats list showing pinned Ramesh Uncle chat at top',
      'Zaroori family chats ko Pin karein',
      'Pin your top 3 family chats'
    ),
  ],
  'wa-notif-sound-vibration': [
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Notifications',
      'Settings > Notifications kholein',
      'Open Settings > Notifications'
    ),
    missing(
      'wa-notification-tone-picker.jpg',
      'Saaf aur tez Notification tone chunein',
      'Pick a clear, loud Notification tone'
    ),
    missing(
      'wa-notification-vibrate-default.jpg',
      'Vibrate ko Default ya Long rakhein',
      'Set Vibrate to Default or Long'
    ),
  ],
  'wa-notif-battery-saver': [
    missing(
      'phone-battery-saver-explained.jpg',
      'Battery Saver background apps rokta hai',
      'Battery Saver pauses background apps'
    ),
    missing(
      'phone-quick-panel-battery-saver-off.jpg',
      'Ghar par Battery Saver OFF rakhein',
      'Turn Battery Saver OFF at home'
    ),
    missing(
      'phone-app-battery-unrestricted.jpg',
      'App Battery ko Unrestricted karein',
      'Set WhatsApp Battery to Unrestricted'
    ),
  ],
  'wa-notif-storage-slow': [
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Storage and data',
      'Settings > Storage and data kholein',
      'Open Settings > Storage and data'
    ),
    missing(
      'wa-manage-storage-usage-bar.jpg',
      'Upar storage usage bar dekhein',
      'Check the top storage bar'
    ),
    missing(
      'wa-storage-clear-forwarded-videos.jpg',
      'Purane bhaari videos Delete karein',
      'Delete watched large forwarded videos'
    ),
  ],
  'wa-notif-app-updates': [
    missing(
      'wa-obsolete-update-prompt.jpg',
      'Screen par Update button dabayein',
      'Tap Update when prompted'
    ),
    provided(
      'phone-apps-home.jpg',
      'Phone home screen showing Play Store icon',
      'Play Store mein WhatsApp Update karein',
      'Search WhatsApp in Play Store & Update'
    ),
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing App updates',
      'Update se koi chat delete nahi hoti',
      'Your chats and contacts stay safe'
    ),
  ],
  'wa-notif-wifi-data': [
    missing(
      'phone-quick-wifi-on.jpg',
      'Ghar par Wi-Fi ON rakhein',
      'Use home Wi-Fi when indoors'
    ),
    missing(
      'phone-quick-mobile-data.jpg',
      'Bahar nikalne par Mobile Data ON karein',
      'Turn ON Mobile Data outside home'
    ),
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Storage and data',
      'Mobile Data par Auto-download band karein',
      'Turn OFF auto-download on Mobile Data'
    ),
  ],

  // 11. Understanding the interface
  'wa-ui-small-icons': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats screen showing Search icon',
      'Magnifying glass = Search',
      'Magnifying glass = Search'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Inside chat showing Paperclip, Camera, and Microphone icons',
      'Pin = Attach | Camera | Mic',
      'Paperclip = Attach | Camera | Mic'
    ),
    missing(
      'wa-camera-icon-closeup.jpg',
      'Camera = Nayi photo khinchna',
      'Camera = Take a new photo'
    ),
    provided(
      'wa-three-dots-menu.jpg',
      'Three dots menu open on WhatsApp',
      'Mic aur 3-dot menu samjhein',
      'Microphone = Voice | 3 dots = Options'
    ),
  ],
  'wa-ui-three-dots': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats header showing 3 vertical dots at top-right',
      'Upar daayein 3 dots (⋮) dekhein',
      'Find 3 vertical dots (⋮) at top-right'
    ),
    provided(
      'wa-three-dots-menu.jpg',
      '3-dot menu showing New group, Linked devices, and Settings',
      'Chats screen ke 3-dot options',
      'Main screen 3-dot menu options'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Inside chat header showing 3 dots at top-right',
      'Chat ke andar 3-dot options',
      'Inside-chat 3-dot menu options'
    ),
  ],
  'wa-ui-updates-changes': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats screen showing bottom navigation tabs',
      'Tabs upar se neeche aa sakte hain',
      'Tabs may shift between top and bottom'
    ),
    missing(
      'wa-features-unchanged-guide.jpg',
      'Saare features bilkul wahi rehte hain',
      'All features work the exact same way'
    ),
    missing(
      'wa-bottom-bar-familiar-labels.jpg',
      '"Chats", "Updates", "Calls" naam dekhein',
      'Look for the familiar tab labels'
    ),
  ],
  'wa-ui-fear-breaking': [
    missing(
      'wa-safe-to-explore.jpg',
      'Koi button dabane se phone kharab nahi hota',
      'Tapping menus cannot break your phone'
    ),
    missing(
      'wa-popup-cancel-button.jpg',
      'Samajh na aaye to "Cancel" dabayein',
      'Tap "Cancel" or Back on confusing popups'
    ),
    missing(
      'wa-delete-confirmation-prompt.jpg',
      'Badi cheez se pehle dobara poochta hai',
      'WhatsApp asks twice before big actions'
    ),
  ],
  'wa-ui-back-undo': [
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat showing top-left Back arrow and keyboard Backspace',
      'Upar baayein Back teer (←) dabayein',
      'Tap top-left Back arrow (←)'
    ),
    missing(
      'kb-backspace-key.jpg',
      'Likhte samay Backspace (⌫) se mitayein',
      'Use keyboard Backspace (⌫) to erase'
    ),
    missing(
      'wa-delete-for-me-undo-toast.jpg',
      'Delete for me ke baad Undo dabayein',
      'Tap "Undo" if deleted by mistake'
    ),
  ],
  'wa-ui-ticks-meaning': [
    missing(
      'wa-single-grey-tick.jpg',
      '1 Grey Tick (✓) = Bheja gaya',
      '1 Grey Tick (✓) = Sent'
    ),
    missing(
      'wa-double-grey-tick.jpg',
      '2 Grey Ticks (✓✓) = Pahunch gaya',
      '2 Grey Ticks (✓✓) = Delivered'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Chat message showing two blue double ticks at bottom-right of photo',
      '2 Blue Ticks (✓✓) = Padh liya gaya',
      '2 Blue Ticks (✓✓) = Read'
    ),
  ],
  'wa-ui-emojis-stickers-gifs': [
    provided(
      'wa-chat-keyboard.jpg',
      'Chat input bar showing Smiley face on left',
      'Smiley face se Emoji/Stickers kholein',
      'Smiley face opens Emojis, GIFs & Stickers'
    ),
    missing(
      'wa-emoji-to-keyboard-toggle.jpg',
      'Wapas ABC ke liye Keyboard icon dabayein',
      'Tap Keyboard icon to return to ABC'
    ),
    provided(
      'wa-message-actions.jpg',
      'Long-pressed item showing Delete trash icon at top',
      'Sticker tap hote hi chala jaata hai',
      'Stickers send in 1 tap (Emoji waits for Send)'
    ),
  ],

  // 12. Emotional & behavioural issues
  'wa-emo-fear-wrong': [
    missing(
      'wa-everyone-learns-step-by-step.jpg',
      'Har koi chhoti galtiyon se seekhta hai',
      'Everyone learns through small tries'
    ),
    missing(
      'wa-safety-prompts-protect.jpg',
      'Safety prompts aapko bachate hain',
      'Built-in confirmations keep you safe'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Friendly WhatsApp chat screen',
      'Roz 1 chhoti cheez practice karein',
      'Practice one simple thing each day'
    ),
  ],
  'wa-emo-guilt-family': [
    missing(
      'wa-no-burden-learning.jpg',
      'Seekhne mein koi bojh nahi',
      'Never feel like a burden asking'
    ),
    missing(
      'ds-bookmark-digital-saathi.jpg',
      'Digital Saathi par kabhi bhi dekhein',
      'Check Digital Saathi calmly anytime'
    ),
    missing(
      'family-let-elder-tap-screen.jpg',
      'Phone apne haath mein rakhkar tap karein',
      'Ask family to let YOU tap the screen'
    ),
  ],
  'wa-emo-embarrassment-slow': [
    missing(
      'wa-take-your-time-no-rush.jpg',
      'Jaldi reply karna zaroori nahi',
      'No need to rush your replies'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'WhatsApp chat showing green Mic button for easy Voice Notes',
      'Type mushkil lage to Voice Note bhejein',
      'Use Voice Notes or Voice Typing anytime'
    ),
    missing(
      'ds-calm-self-paced-reading.jpg',
      'Apni speed se aaram se padhein',
      'Read at your own comfortable pace'
    ),
  ],
  'wa-emo-giving-up': [
    missing(
      'wa-internet-lag-not-your-fault.jpg',
      'Internet delay aapki galti nahi hai',
      'Slow taps or network delays happen'
    ),
    missing(
      'wa-calm-second-try.jpg',
      'Shant rehkar Step 1 se dobara karein',
      'Close, breathe, and try Step 1 calmly'
    ),
    missing(
      'phone-check-wifi-data-basics.jpg',
      'Wi-Fi ya Mobile Data ON check karein',
      'Check that Wi-Fi or Mobile Data is ON'
    ),
  ],
  'wa-emo-forgetting-steps': [
    missing(
      'wa-normal-to-forget-rare-steps.jpg',
      'Mahine mein ek baar wale steps bhoolna normal hai',
      'Forgetting rare steps is totally normal'
    ),
    missing(
      'elder-pocket-notebook-4-tasks.jpg',
      'Chhoti diary mein 4 zaroori kaam likhein',
      'Keep a small notebook for top 4 tasks'
    ),
    missing(
      'ds-save-guide-on-whatsapp.jpg',
      'Guide apne WhatsApp par save rakhein',
      'Share guide to your own WhatsApp chat'
    ),
  ],
  'wa-emo-one-family-member': [
    missing(
      'wa-dont-wait-for-one-person.jpg',
      'Chhoti setting ke liye intezaar na karein',
      'Don’t stay stuck waiting on one person'
    ),
    missing(
      'ds-solve-80-percent-yourself.jpg',
      '80% problems khud 2 min mein hal karein',
      'Solve everyday hurdles in 2 minutes'
    ),
    missing(
      'family-share-digital-saathi-all.jpg',
      'Poore parivaar ke saath share karein',
      'Share Digital Saathi with the whole family'
    ),
  ],
  'wa-emo-anxiety-left-out': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats screen showing Sharma Family Group',
      'Saare 100 messages padhna zaroori nahi',
      'You don’t need to read every message'
    ),
    provided(
      'wa-message-actions.jpg',
      'Long-pressed garden photo showing 👍 ❤️ 😂 🙏 emoji reactions',
      'Photo par 1 sec dabakar ❤️ lagayein',
      'Hold any photo to tap ❤️ or 🙏'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Chat bar to send a quick greeting',
      'Ek chhota "Good morning" ya 🙏 bhejein',
      'Send a quick greeting or emoji'
    ),
  ],
  'wa-emo-feeling-judged': [
    missing(
      'ds-nobody-born-knowing-tech.jpg',
      'Har kisi ne kabhi pehli baar poocha hai',
      'Everyone learns basic terms once'
    ),
    missing(
      'ds-judgment-free-simple-steps.jpg',
      'Yahan har basic button ki poori izzat hai',
      'Respectful, judgment-free explanations'
    ),
    missing(
      'ds-reread-anytime-pride.jpg',
      'Ek guide ko 10 baar aaram se padhein',
      'Re-read any guide as often as you like'
    ),
  ],

  // 13. Practical & physical barriers
  'wa-phys-poor-eyesight': [
    provided(
      'wa-settings-account.jpg',
      'WhatsApp Settings showing Chats option',
      'WhatsApp Settings > Chats > Font size',
      'WhatsApp Settings > Chats > Font size'
    ),
    missing(
      'phone-display-font-size-slider.jpg',
      'Phone Display mein Font size bada karein',
      'Increase Phone Display Font & Display size'
    ),
    missing(
      'ds-footer-bada-a-plus-button.jpg',
      'Digital Saathi par "Bada (A+)" chunein',
      'Tap "Large (A+)" at the bottom of this site'
    ),
  ],
  'wa-phys-shaky-hands': [
    missing(
      'phone-hold-two-hands-table.jpg',
      'Dono haath ya table par rakhkar tap karein',
      'Rest phone or use both hands steadily'
    ),
    missing(
      'kb-tall-wide-spacing.jpg',
      'Keyboard aur Display size bada rakhein',
      'Use Tall keyboard & Large display size'
    ),
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Accessibility option',
      'Accessibility settings se mis-tap rokein',
      'Set Touch & hold delay in Accessibility'
    ),
  ],
  'wa-phys-hearing-difficulty': [
    missing(
      'wa-call-speaker-button-on.jpg',
      'Call par Speaker button dabayein',
      'Tap the Speaker icon during calls'
    ),
    missing(
      'phone-call-volume-maximum.jpg',
      'Side Volume Up button poora badhayein',
      'Raise Volume Up to maximum during call'
    ),
    missing(
      'phone-earphones-hearing-aid.jpg',
      'Shant kamra ya earphones use karein',
      'Use earphones/hearing aids in a quiet room'
    ),
  ],
  'wa-phys-old-phone-lag': [
    missing(
      'phone-recent-apps-close-all.jpg',
      'Peeche khule faltu apps band karein',
      'Close unused background apps'
    ),
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Storage and data',
      'Manage storage se 2 GB jagah khali karein',
      'Free at least 2 GB via Manage storage'
    ),
    missing(
      'phone-power-restart-weekly.jpg',
      'Hafte mein ek baar Restart karein',
      'Restart your phone once every few days'
    ),
  ],
  'wa-phys-language-barrier': [
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing App language option',
      'Settings > App language kholein',
      'Open Settings > App language'
    ),
    missing(
      'wa-app-language-hindi-select.jpg',
      '"हिन्दी (Hindi)" ya apni bhasha chunein',
      'Select Hindi or your regional language'
    ),
    missing(
      'wa-menus-now-in-hindi.jpg',
      'Sabhi buttons aapki bhasha mein dikhenge',
      'Menus immediately switch to your language'
    ),
  ],
  'wa-phys-shared-phone': [
    missing(
      'wa-shared-phone-no-passwords.jpg',
      'Bank passwords chats mein na chhodein',
      'Keep bank PINs/passwords out of chats'
    ),
    provided(
      'wa-settings-more.jpg',
      'WhatsApp Settings showing Parental controls',
      'Family controls ke baare mein poochein',
      'Ask family gently about Parental controls'
    ),
    missing(
      'wa-chat-lock-pin-fingerprint.jpg',
      'Khaas chat par Chat lock lagayein',
      'Use Chat lock with PIN or fingerprint'
    ),
  ],

  // Non-WhatsApp guides
  'wifi-connect': [
    missing('phone-settings-gear-icon.jpg', 'Settings kholein', 'Open Phone Settings'),
    missing('phone-wifi-toggle-on.jpg', 'Wi-Fi ON karein', 'Turn Wi-Fi ON'),
    missing('phone-wifi-network-list.jpg', 'Apne ghar ka Wi-Fi chunein', 'Select your home Wi-Fi name'),
    missing('phone-wifi-password-connect.jpg', 'Password daalkar Connect dabayein', 'Enter password and tap Connect'),
  ],
  'netflix-tv': [
    missing('tv-remote-home-button.jpg', 'Remote par Home dabayein', 'Press Home on TV remote'),
    missing('tv-home-netflix-hotstar-apps.jpg', 'Netflix / Hotstar app kholein', 'Open Netflix, Hotstar, or YouTube'),
    missing('tv-app-select-profile.jpg', 'Apna Profile naam chunein', 'Select your Profile name'),
    missing('tv-app-search-movie.jpg', 'Search mein movie ya show likhein', 'Search for your movie or show'),
  ],
  'mobile-text-volume': [
    missing('phone-settings-display.jpg', 'Settings > Display kholein', 'Open Settings > Display'),
    missing('phone-display-font-size-slider.jpg', 'Font size aage badhayein', 'Slide Font & Display size right'),
    missing('phone-settings-sound-vibration.jpg', 'Sound & Vibration kholein', 'Open Sound & Vibration'),
    missing('phone-sound-volume-sliders.jpg', 'Ring aur Media volume badhayein', 'Raise Ring, Media & Alarm sliders'),
  ],
  'upi-safety': [
    missing('upi-app-home-screen.jpg', 'Apna UPI app kholein', 'Open Google Pay, PhonePe, or Paytm'),
    missing('upi-scan-qr-camera.jpg', 'Scan any QR par camera rakhein', 'Tap Scan any QR & point camera'),
    missing('upi-verify-name-enter-pin.jpg', 'Naam/Rakam check karke PIN daalein', 'Verify name & amount, then enter PIN'),
    missing('upi-check-bank-balance.jpg', 'Check Bank Balance par tap karein', 'Tap Check Bank Balance'),
  ],
  'video-call': [
    provided(
      'wa-chats-home.jpg',
      'WhatsApp Chats screen to select family member',
      'Parivaar ki chat kholein',
      'Open the family member’s chat'
    ),
    provided(
      'wa-chat-keyboard.jpg',
      'Chat header showing Video Camera icon at top-right',
      'Upar Video Camera icon dabayein',
      'Tap the top-right Video Camera icon'
    ),
    missing('wa-video-call-hold-eye-level.jpg', 'Phone chehre ke saamne rakhein', 'Hold phone comfortably in front'),
    missing('wa-video-call-red-end-button.jpg', 'Baat khatam hone par laal button dabayein', 'Tap the red phone button to end'),
  ],
  'social-facebook': [
    provided(
      'phone-apps-home.jpg',
      'Phone home screen showing Social Media folder with Facebook icon',
      'Facebook app kholein',
      'Open the blue Facebook app'
    ),
    missing('fb-feed-scroll-posts.jpg', 'Upar scroll karke posts dekhein', 'Scroll up to view family posts'),
    missing('fb-photo-like-thumbsup.jpg', 'Photo ke neeche Like dabayein', 'Tap Like below any photo'),
    missing('fb-photo-comment-send.jpg', 'Comment likhkar Send dabayein', 'Tap Comment, type, and Send'),
  ],
  'scam-safety': [
    missing('safety-never-share-otp-pin.jpg', 'OTP aur PIN kabhi na batayein', 'NEVER share OTP, ATM PIN, or Password'),
    missing('safety-fake-lottery-kyc-hangup.jpg', 'Dhamki ya lottery call kaat dein', 'Hang up on KYC or lottery threats'),
    missing('safety-no-unknown-blue-links.jpg', 'Anjaan neele links par click na karein', 'Do not tap unknown blue links'),
    missing('safety-verify-with-family-first.jpg', 'Shaq hone par parivaar ko dikhayein', 'Show suspicious messages to family first'),
  ],
};

function deriveHeading(stepText, index, lang) {
  const colonIdx = stepText.indexOf(':');
  if (colonIdx > 3 && colonIdx < 32) {
    return stepText.slice(0, colonIdx).trim();
  }
  const stepWord = getLanguageMeta(lang).stepWord || 'Step';
  return `${stepWord} ${index + 1}`;
}

export function getStepMedia(guideId, stepIndex, stepText, lang) {
  const fallbackKey = lang === 'hi' || lang === 'mr' ? 'hinglish' : 'en';
  const entries = STEP_MEDIA_MAP[guideId];
  if (entries && entries[stepIndex]) {
    const entry = entries[stepIndex];
    return {
      heading:
        entry.heading?.[lang] ||
        entry.heading?.[fallbackKey] ||
        deriveHeading(stepText, stepIndex, lang),
      imagePath: entry.imagePath || null,
      imageAlt: entry.alt || null,
      note: entry.note?.[lang] || entry.note?.[fallbackKey] || null,
    };
  }

  return {
    heading: deriveHeading(stepText, stepIndex, lang),
    imagePath: null,
    imageAlt: null,
    note: null,
  };
}
