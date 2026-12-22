/**
 * `/ecosystem/<id>/`: one page per product on the docs site.
 *
 * 🔴 THIS SITE'S OWN ANGLE: what to have ready before you start, and what will stop you. The website
 * (`habitforge.aoneahsan.com/ecosystem/<id>`) writes about the habit each product goes with instead, so the two hosts
 * never tell a product the same way. Every requirement was read on the product's own live pages on
 * `ECOSYSTEM_PAGES_CHECKED`. No prices: a price needs its source and date beside it, and the product's own page has both.
 */
export interface EcosystemPageCopy {
  readonly title: string;
  /** The search description, 140 to 160 characters (SEO-16). Not shown on the page. */
  readonly description: string;
  readonly intro: string;
  /** What to have in hand first. */
  readonly ready: readonly string[];
  readonly parts: readonly (readonly [ask: string, answer: string])[];
}

/** The day the requirements were read and the pages last changed: their `lastmod`. */
export const ECOSYSTEM_PAGES_CHECKED = '2026-12-22';

export const READY_HEADING = 'Have this ready';
export const BACK_TO_LIST = 'Back to all products';

export const ECOSYSTEM_PAGES: Readonly<Record<string, EcosystemPageCopy>> = {
  rentparty: {
    title: 'Before you start a Rent Party game',
    description: 'What to know before a first Rent Party game: no install and no sign-up on one shared phone, a Google account for online tables, and what paid plans add.',
    intro: 'Nothing has to be installed and nobody has to sign up for a first game. You need an account later, for online tables.',
    ready: ['A current browser, iPhone and iPad included, or Android 8.0 for the app', 'Two or more players, or CPU characters in the empty seats', 'A Google account, for online play and cloud saves only'],
    parts: [
      ['When does an account become necessary?', 'At the online table. One phone passed around, or a game against the CPU, runs signed out. Online rooms, saves that follow you and coins need a Google sign-in.'],
      ['Which permissions will it ask for?', 'Notifications, the microphone or the camera, each at the moment you pick a feature that uses it. A room code can be typed instead of scanned.'],
      ['What does the free plan leave out?', 'None of the game. Every mode, every house rule and online play are in it. Paid plans add to the AI extras around the table.'],
    ],
  },
  lifewell: {
    title: 'Before you start with LifeWell',
    description: 'What to decide before you open LifeWell: whose names to add first, which parts stay switched off until you want them, and how it treats your phone contacts.',
    intro: 'Decide first what you want to keep in it. LifeWell opens on people and moments, and every other part waits until you switch it on.',
    ready: ['A browser or an Android phone', 'A Google account', 'The names of three or four people to begin with'],
    parts: [
      ['Does it read your contacts?', 'One at a time and only when you ask. Pressing Contacts fills in a single phone number; the address book as a whole is never read.'],
      ['What should you know about location?', 'Background location is a separate choice on Android and off at the start. If you turn it on, rounded points stay on the phone for up to 90 days, and syncing them is one more switch.'],
      ['What is it not?', 'A medical device. The health parts keep records, and they do not diagnose or interpret anything. You can export your data and delete the account yourself.'],
    ],
  },
  'native-update': {
    title: 'Before you add Native Update to an app',
    description: 'What to check before you add Native Update: whether your app is Capacitor or Flutter, what an over-the-air fix can change, and what still needs the store.',
    intro: 'Check which kind of app you have, because the answer changes how much of Native Update you can use.',
    ready: ['A Capacitor, React Native, Flutter or native Android app', 'A signing key pair, with the private half kept secret', 'A server or CI secret store for any access token'],
    parts: [
      ['Which stack gets the most?', 'Capacitor, on Android and iOS. The React Native, Flutter and native SDKs work on Android only today, and Flutter\'s updates images and settings, not code.'],
      ['Can you skip the store altogether?', 'No. A change to Java, Kotlin or Swift still needs a new build and a review. Over the air is for the web bundle.'],
      ['Who should look elsewhere?', 'A team that needs a contract about uptime. The hosted plans carry none, though you can run your own update server and set your own terms.'],
    ],
  },
  'aoneahsan-portfolio': {
    title: 'Before you book a call with Ahsan Mahmood',
    description: 'The first call with Ahsan Mahmood is thirty minutes and free. Here are the three answers to bring, so that the time goes on your project and not on basics.',
    intro: 'The first call is thirty minutes and free. It goes further if you arrive with three answers.',
    ready: ['What you want built, in two or three sentences', 'Roughly when you need it', 'A budget range'],
    parts: [
      ['When will you see a price?', 'After the call, once the deliverables and the integrations are on paper. The quote that follows is a firm one.'],
      ['What about the time difference?', 'He works from Lahore, five hours ahead of UTC. Pick a time that suits both ends when you book.'],
      ['Could the answer be no?', 'Yes. If the work suits somebody else better he says so on the call, which costs you half an hour and saves a month.'],
    ],
  },
  labflow: {
    title: 'Before your lab moves to LabFlow',
    description: 'What to settle before a diagnostic lab moves to LabFlow: your own reference intervals, who may release a result, and what to do when the internet drops.',
    intro: 'Settle two things before anyone signs in: your own reference intervals, and who may release a result.',
    ready: ['The reference intervals your laboratory has established', 'At least two people, since nobody releases a result they entered', 'A steady connection at the bench'],
    parts: [
      ['Why two people?', 'The person who typed a result cannot make the decision to release it. A lab of one will meet that rule on the first morning.'],
      ['What happens when the internet drops?', 'Entering, checking and releasing results all need a connection, so plan a paper fallback for an outage.'],
      ['What will an auditor ask?', 'Whether it is certified. It is not, and its site says no software can be. What it keeps is the history: a correction becomes a new version, and the first one stays readable.'],
    ],
  },
  'video-controls-plus': {
    title: 'Before you install Video Controls Plus',
    description: 'What to know before you install Video Controls Plus: which browsers it runs in, which keys work straight away and which of them wait for an account.',
    intro: 'It adds buttons and keys to video in the browser. Some of those keys work at once and some wait for an account, so here is which.',
    ready: ['Chrome, Firefox or Edge', 'A site that plays ordinary HTML5 video', 'A Google account, for the keys listed below'],
    parts: [
      ['What works without an account?', 'Speed on the bracket keys, the speed presets and stepping frame by frame.'],
      ['What needs one?', 'The loop, the audio boost, picture-in-picture, filters, screenshots and notes. You connect once, on the website, and the extension picks it up.'],
      ['Will your settings move to another browser?', 'With cloud sync on, they will. Without an account, export them to a file and import that file on the other side.'],
    ],
  },
  ztools: {
    title: 'Before you use a ZTools tool',
    description: 'What a ZTools tool needs from you: usually nothing, since most run on the page itself. A few run on a server and ask you to sign in, and this says which.',
    intro: 'For most of them there is nothing to prepare: open the page and use it. A few run on a server and ask you to sign in.',
    ready: ['Any modern browser, or Android 8.0 for the app', 'The file or the text you want changed', 'A Google account, for server tools, shared AI and Speak'],
    parts: [
      ['How do you know where a file goes?', 'Read the line on the tool before you add it. Tools that work in the browser keep the file on your computer, and tools that need the server say so.'],
      ['Is there a limit?', 'Browser tools have none and want no account. Anything on the server counts against an allowance, on the free plan as well.'],
      ['Which one surprises people?', 'The background remover. It runs on the server, because the model behind it is too heavy for a browser tab.'],
    ],
  },
  windowsweep: {
    title: 'Before you run windowsweep',
    description: 'What to do before you run windowsweep: check the Windows version, scan first, read the list of paths, and keep the real run for another day entirely.',
    intro: 'Check the Windows version, then plan on a scan first and a real run on another day.',
    ready: ['Windows 10 version 1809 or later, or Windows 11', 'Node 14 or newer, only if you start it with npx', 'Ten minutes to read what the scan prints'],
    parts: [
      ['Do you need Node?', 'Not for the desktop app, which carries what it needs, and not for a copy of the repository. The npx route is the only one that asks for it.'],
      ['What has no way back?', 'Emptying the Recycle Bin, clearing the event logs and removing a program you picked. The first two also want a deep-run flag, so they cannot happen by accident.'],
      ['How much space will you gain?', 'Nobody can say before the scan, its own site included. The scan of your disk is the estimate.'],
    ],
  },
  achat: {
    title: 'Before you move a chat to AchatAI',
    description: 'Choose the kind of chat before the first message in AchatAI. The kind decides who can read it, how long it stays and whether anybody needs an account.',
    intro: 'Pick the kind of chat before the first message, since the kind decides who can read it and how long it stays.',
    ready: ['A current browser, or the Android app from Google Play', 'A Google account, for everything except anonymous rooms', 'A username you do not mind strangers seeing'],
    parts: [
      ['Which chats are end-to-end encrypted?', 'One-to-one chats and private groups, and a room if you give it a password. A community is not, so write there as you would in public.'],
      ['How long does an anonymous room last?', 'A few days. Its messages are deleted on a timer, and the only way to stop that is for a member who has signed in to claim the room.'],
      ['Can a stranger message you?', 'They can ask to. Until you say yes there is no chat, and ignoring the request is a perfectly good answer.'],
    ],
  },
  clearhire: {
    title: 'Before you build a resume in ClearHire',
    description: 'What to gather before you build a resume in ClearHire: job dates first, since those are what a past employer is asked to confirm, and then the wording.',
    intro: 'Collect the dates first. Everything else can be written in the app, and dates are what a past employer will be asked to confirm.',
    ready: ['Start and end months for each job', 'A contact at each company you want to confirm', 'One real advert for the role you are after'],
    parts: [
      ['Can you begin without signing up?', 'Yes. The career tools are free and most of the site opens with no account. You make one when there is something to keep.'],
      ['How long does a confirmation take?', 'As long as the company takes. Until a named employer replies, the line is shown as not confirmed, so ask early.'],
      ['Why bring an advert?', 'A resume written for one role is easier to finish than one written for all of them. If you cannot find an advert, the target is still too vague.'],
    ],
  },
  netcage: {
    title: 'Before you install NetCage',
    description: 'What to know before you install NetCage: it comes from its own website and not from a store, and it uses the one VPN slot that Android gives each phone.',
    intro: 'NetCage comes from its own website and works through Android\'s VPN slot. Both of those are worth a minute before you tap install.',
    ready: ['Android 8.0 or newer', 'Permission for your browser to install one app, which you can take back afterwards', 'No other VPN you need at the same time'],
    parts: [
      ['Why does Android show a VPN dialog?', 'Because that is the only door Android gives an app for refusing connections. NetCage\'s tunnel has no server at the other end, so nothing is sent through it.'],
      ['Is an account needed?', 'Not for blocking, for profiles or for importing a shared pack. Publishing a pack of your own needs a Google sign-in.'],
      ['How do you get everything back quickly?', 'The notification has a button that lifts every block for fifteen minutes.'],
    ],
  },
  empora: {
    title: 'Before you install Empora',
    description: 'What to check before you install Empora: the PHP, WordPress and WooCommerce versions on your site, and the list of plugins you are hoping to retire.',
    intro: 'Look at three version numbers on your site and make a list of the plugins you hope to retire.',
    ready: ['WordPress 6.6, WooCommerce 8.0 and PHP 8.1, or newer', 'Admin access to upload a plugin', 'The list of plugins it is meant to replace'],
    parts: [
      ['What changes on the day you install it?', 'You gain an Empora menu in the admin, and the shop front stays as it was. Each module starts working when you switch it on.'],
      ['How are free updates delivered?', 'By hand for now. Until its WordPress.org listing exists, you upload the newer ZIP over the old one.'],
      ['What if your server cannot reach theirs?', 'Paid modules check their licence every twelve hours and carry on for up to three days without an answer. The free modules need no licence.'],
    ],
  },
  trizlink: {
    title: 'Before you share a Trizlink link',
    description: 'What to decide before you share a Trizlink link: the ending, because the address behind it can change later and the link people have saved cannot.',
    intro: 'Choose the ending of the link with care. The address behind it can change later, and the link people have already saved cannot.',
    ready: ['An account, one for the web and the phone', 'The slug you want, short enough to say aloud', 'Access to your DNS, if you will use your own domain'],
    parts: [
      ['How exact are the click counts?', 'Treat them as an estimate. Trizlink does not store visitors\' IP addresses, so country and repeat visits are rough by design.'],
      ['Can you schedule posts from it?', 'You can draft them. Sending them to a social network is not switched on, so keep the tool you post with today.'],
      ['What makes a split test fair?', 'Send both versions out in the same post on the same day. If anything else differs, the numbers compare two days and not two pages.'],
    ],
  },
  callvault: {
    title: 'Before you record a call with CallVault',
    description: 'What to learn before you record a call with CallVault: your local rule on recording, and that telling the other person is left to you and not to the app.',
    intro: 'Learn your local rule about recording calls first. The app does not announce itself on the line, so telling the other person is up to you.',
    ready: ['Android 8.0 or newer', 'The APK from its own releases page, and the checksum to compare', 'A quiet place for a call on speaker'],
    parts: [
      ['Why speaker?', 'Android does not hand ordinary apps the network\'s side of a call, so CallVault listens through the microphone. On many phones the other voice is clear only on speaker.'],
      ['Which calls can it not record?', 'WhatsApp, Viber, Meet and other internet calls. It is for calls made over the phone network.'],
      ['Do you have to sign in?', 'Not for the first hundred recordings, which stay on the phone. A Google sign-in lifts that count and makes private backup possible.'],
    ],
  },
  pregnancypal: {
    title: 'Before you start a PregnancyPal record',
    description: 'What you need to start a PregnancyPal record: very little, in any week. The rest is filled in as appointments come, and this page says what to have near.',
    intro: 'You can begin on any week with very little. Most people fill in the rest as appointments come.',
    ready: ['Your due date, or your best guess at it', 'A Google account, since there is no separate password', 'The notes from your last visit, if you have them'],
    parts: [
      ['What is free for good?', 'The everyday record: visits, readings, medication, kicks and feeds, with five reminders. Exporting or deleting your record is on every plan too.'],
      ['How do you let your partner in?', 'You send a link yourself. It works once, within seven days, and only for the Google account you made it for.'],
      ['Which languages does it speak?', 'English only today. Readings can be shown in the units your clinic uses. For anything that worries you, call the clinic and not an app.'],
    ],
  },
  tilawah: {
    title: 'Before your first Tilawah lesson',
    description: 'How to begin with Tilawah: take a recorded lesson first, note the part you want corrected, and then book a live session with a teacher who can hear you.',
    intro: 'Start with a recorded lesson and book a teacher once you know which part you want corrected.',
    ready: ['A browser on a phone or a computer', 'Headphones and a quiet corner', 'A free half hour in your own time zone, for a live session'],
    parts: [
      ['Recorded or live first?', 'Recorded. Those lessons cover Tajweed and Tafseer at whatever speed you like, and they show you what to ask a teacher.'],
      ['How should you prepare for a session?', 'Choose a short passage and read it aloud a few times that day. Sessions are one to one, so your own mistakes are the lesson.'],
      ['Is there anything to buy?', 'No. The platform is free to learn on. What it asks for is a regular time, and that part is yours to protect.'],
    ],
  },
  macleanup: {
    title: 'Before you run macleanup',
    description: 'What to do before you run macleanup: back up what you cannot replace. Previews are harmless, and most of the real sections do not pass through the Trash.',
    intro: 'Make a backup of whatever you cannot replace. Previews are harmless, and most of the real sections do not go through the Trash.',
    ready: ['macOS 11 or later, on Apple silicon or Intel', 'A current backup', 'One section number to start with'],
    parts: [
      ['Can you run only part of it?', 'Yes, and you should. Name sections by number and nothing outside them is touched. A saved profile keeps your usual set.'],
      ['Why did the free space not change?', 'macOS may be holding it in snapshots. The desktop app shows used, purgeable and snapshot space apart, so you can see where it went.'],
      ['Which steps need extra care?', 'The deeper sections, which ask for two separate flags before they do anything. Leave them until the ordinary ones feel familiar.'],
    ],
  },
  'linux-cleanup': {
    title: 'Before you run linux-cleanup',
    description: 'What to run first with linux-cleanup: the read-only scan. It costs nothing, shows what the caches hold, and may tell you nothing there is worth cleaning.',
    intro: 'Run the read-only scan as your first command. It costs nothing, and it may tell you there is nothing worth cleaning.',
    ready: ['An x86_64 machine for the desktop app', 'Node, if you use the command line through npx', 'A copy of anything in Downloads you care about'],
    parts: [
      ['Where do deleted files go?', 'Nowhere you can fetch them from. It keeps no backup and does not use the Trash, so the dry run is your chance to object.'],
      ['Will it empty your caches?', 'It prunes them. By default a cached file goes only after a hundred days without being read or changed.'],
      ['What does it refuse?', 'Paths inside places such as Documents, Pictures and your SSH folder, even through a symlink. Old downloads and stale project folders are asked about one by one.'],
    ],
  },
  waylock: {
    title: 'Before you wait for Waylock',
    description: 'Waylock has no public install yet. The only way in is an invitation to its internal test on Google Play, so plan your deliveries with something else for now.',
    intro: 'There is no public install yet. The only way in is an invitation to its internal test on Google Play, so plan your deliveries with something else for now.',
    ready: ['An Android 8.0 phone, when the time comes', 'A Google account', 'Your usual list of stops, to judge it by'],
    parts: [
      ['What will it promise?', 'An order for your stops. It says outright that it cannot promise the shortest trip, a deadline or an exact arrival time.'],
      ['Will there be an iPhone version?', 'None exists, and the website does not plan routes. Android is the whole product.'],
      ['How far has it got?', 'Its controls are in the app\'s code, and none has yet passed the checks on real devices that the team wants before a release.'],
    ],
  },
  'capacitor-auth-manager': {
    title: 'Before you add Capacitor Auth Manager',
    description: 'What to confirm before you add Capacitor Auth Manager: that Google sign-in alone is enough for your users, since version 4 switches on no other provider.',
    intro: 'Confirm that Google alone is enough for your users. Version 4 switches on no other provider.',
    ready: ['A Capacitor app', 'A Google Cloud project with an OAuth client for each platform you ship', 'A backend that can verify the token you receive'],
    parts: [
      ['Is Firebase needed?', 'No. The package has no dependency on it, so an app on Supabase or a server of its own can use the same call.'],
      ['Where do sign-ins usually break?', 'In the Google console and not in the code. The Android client has to know your package name and the fingerprint of the key that signed the build.'],
      ['How should you test it?', 'On a real phone, with a build signed the way the released one will be. A green test in the browser tells you about the browser.'],
    ],
  },
  eatthis: {
    title: 'Before you ask Eat This',
    description: 'How to ask Eat This a good question: bring one at a time, whether it is a nutrient, how you feel today, or a food you already have waiting in the kitchen.',
    intro: 'Come with one question at a time: a nutrient, how you feel, or a food you already have in the kitchen.',
    ready: ['Any browser', 'The foods you leave out, such as dairy, nuts or gluten', 'Your doctor\'s number, if the question is really about an illness'],
    parts: [
      ['What earns a food its place on a list?', 'One serving has to give at least five per cent of what you need in a day. That is why some lists are short.'],
      ['Which foods are missing?', 'Powders, fortified products and anything processed. Only whole foods are listed, so a supplement will not turn up.'],
      ['Is an account useful?', 'Only for carrying your diet, favourites and reminders between devices. Reading every page is free without one.'],
    ],
  },
  slackvault: {
    title: 'Before you set up SlackVault',
    description: 'What to set aside before SlackVault: about an hour, whoever runs your Slack workspace, and three things to connect, one a Firebase project that you own.',
    intro: 'Set aside an hour and ask whoever runs your Slack workspace. There are three things to connect, and one of them is a Firebase project that you own.',
    ready: ['Chrome, Edge or Brave with developer mode allowed', 'A Google account, for a Firebase project with Cloud Firestore', 'Approval to install a read-only app in Slack'],
    parts: [
      ['Why is there a ZIP to unpack?', 'The extension is loaded by hand from its install page. Keep the unpacked folder somewhere permanent, because the browser reads it from there.'],
      ['What decides which channels are saved?', 'The permissions you approve. Allow public channels only, and only those are copied.'],
      ['When is it the wrong tool?', 'For a legal hold, or for records a regulator must accept. It is a copy for your team, and it cannot put messages back into Slack.'],
    ],
  },
  smsapp: {
    title: 'Before you send with SMS App',
    description: 'What to check before you send with SMS App: what your mobile operator charges and allows, because every message on the list leaves from your own SIM card.',
    intro: 'The messages leave from your own SIM, so your mobile operator\'s charges and rules apply to every one of them.',
    ready: ['An Android phone with a Pakistani SIM set as the default for SMS', 'A Google account, to register the phone', 'The list, and people\'s agreement to hear from you'],
    parts: [
      ['How many can you send on the first day?', 'Ten on the free plan. Each day in a row adds ten, up to seventy a day, and a missed day starts the count again.'],
      ['Does "sent" mean "read"?', 'No. The phone knows that it handed the message over. Whether anybody read it is something the app never claims.'],
      ['Can it see your own messages?', 'It does not ask for your inbox or your call log. Uploading contacts is a separate choice from letting the app read them.'],
    ],
  },
  'strata-storage': {
    title: 'Before you install Strata Storage',
    description: 'When Strata Storage is worth installing, and when localStorage is enough: what to know about your app, its platforms and its data before you add the package.',
    intro: 'If your app is one website that saves two settings, use localStorage and stop reading. Strata earns its place when there are several kinds of storage to look after.',
    ready: ['Node 24.13 or later, and an ESM project', 'Capacitor, if you want the iOS and Android adapters', 'A phone to test on, for anything secure'],
    parts: [
      ['Which adapters work at once?', 'Six common web ones. The URL adapter and the native ones need to be registered, and the native ones need a Capacitor sync after that.'],
      ['Does it run on a server?', 'It imports and runs there with the memory adapter only, which is enough for server rendering and forgets everything afterwards.'],
      ['What can a browser test not prove?', 'Anything about the Keychain, SQLite or Android\'s encrypted store. Check those on a device before you rely on them.'],
    ],
  },
};
