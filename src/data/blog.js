import { SiExpo, SiFastlane, SiJetpackcompose, SiKotlin, SiReact } from "react-icons/si";
import {
  MdAccountTree,
  MdAnimation,
  MdArrowForward,
  MdCode,
  MdCompress,
  MdRocketLaunch,
  MdTouchApp,
} from "react-icons/md";

// `sections` is the article: each has a heading, paragraphs, and optional `code`.
export const posts = [
  {
    id: "new-architecture",
    meta: "Mobile Dev · Dec 2025",
    title: "Migrating to React Native's New Architecture",
    excerpt:
      "A practical order of work for moving an app to Fabric and Turbo Modules.",
    gradient: "linear-gradient(140deg,#0b3a4a,#101428)",
    icons: [
      { Icon: SiReact, color: "#61dafb" },
      { Icon: MdAccountTree, color: "#fff" },
    ],
    sections: [
      {
        heading: "Why you can't put it off",
        text: [
          "The New Architecture became the default in React Native 0.76. From 0.82 it is the only option: setting newArchEnabled=false on Android, or RCT_NEW_ARCH_ENABLED=0 on iOS, is simply ignored. On the Expo side, SDK 54 is the last release that can still run the old architecture.",
          "So the question is no longer whether to migrate, but whether you do it as a planned step or as a surprise during an upgrade.",
        ],
      },
      {
        heading: "What actually changes",
        text: [
          "The old bridge passed serialized messages between JavaScript and native code asynchronously. The New Architecture replaces it with JSI, which lets JavaScript hold references to native objects and call them directly.",
          "Two things are built on top of that. Fabric is the new renderer, which can measure and update layout synchronously. Turbo Modules are native modules that load only when first used, with types generated from a TypeScript or Flow spec.",
        ],
      },
      {
        heading: "Step 1: audit your dependencies",
        text: [
          "Most migration trouble comes from libraries, not from your own screens. Expo Doctor checks your packages against React Native Directory and lists the ones that are unsupported or unmaintained. In a bare project, look up each native library in the directory yourself.",
          "An interop layer keeps many older libraries working without changes, but treat it as a safety net. If a library has had no release for a long time, plan its replacement now.",
        ],
        code: "npx expo-doctor",
      },
      {
        heading: "Step 2: switch it on before you upgrade",
        text: [
          "If you are on a version that still supports both architectures, enable the new one there first. That way, when something breaks, you know the architecture caused it and not one of the many other changes in a version upgrade.",
        ],
        code: "# android/gradle.properties\nnewArchEnabled=true\n\n# iOS\ncd ios && RCT_NEW_ARCH_ENABLED=1 bundle exec pod install",
      },
      {
        heading: "Step 3: test the risky places",
        text: [
          "Go through the app in a release build, on a real low-end Android phone if you have one. Give extra time to maps, camera, video, bottom sheets, long lists, and anything that measures layout or calls setNativeProps.",
          "Also watch for code that depended on timing. React 18 features such as automatic batching take full effect on the New Architecture, so several state updates that used to cause several renders may now cause one.",
        ],
      },
      {
        heading: "Takeaway",
        text: [
          "Audit the libraries, flip the switch on your current version, test in release mode, and only then upgrade React Native. Small, separate steps make each problem easy to trace.",
        ],
      },
    ],
  },
  {
    id: "compose-vs-xml",
    meta: "Kotlin · Dec 2025",
    title: "Jetpack Compose vs XML: When to Choose What",
    excerpt: "Comparing performance, maintainability, and developer experience.",
    gradient: "linear-gradient(140deg,#123d2c,#14213d)",
    icons: [
      { Icon: SiJetpackcompose, color: "#4ade80" },
      { Icon: MdCode, color: "#ffb74d" },
    ],
    sections: [
      {
        heading: "The short answer",
        text: [
          "For a new app or a new screen, choose Compose. For a stable XML screen that nobody needs to change, leave it alone. The two work together in one app, so you never have to rewrite everything at once.",
        ],
      },
      {
        heading: "Two ways of thinking",
        text: [
          "With XML you describe a layout, find its views, and change them by hand when data changes. The bugs come from forgetting one of those changes: the list loads, but the spinner stays visible.",
          "With Compose you write a function from state to UI. When the state changes, the function runs again, so the screen and the data can't drift apart in that way.",
        ],
        code: "@Composable\nfun OrderScreen(state: OrderState) {\n    if (state.isLoading) {\n        CircularProgressIndicator()\n    } else {\n        LazyColumn {\n            items(state.orders, key = { it.id }) { order ->\n                Text(order.title)\n            }\n        }\n    }\n}",
      },
      {
        heading: "Performance",
        text: [
          "Never judge Compose by a debug build. Debug builds are noticeably slower, so measure a release build with R8 enabled.",
          "Most slow Compose screens come down to unnecessary recomposition. Give list items a stable key, read fast-changing state such as scroll position as late as possible, and keep heavy work out of composables. Baseline Profiles also help startup by compiling important code paths ahead of time.",
        ],
      },
      {
        heading: "When XML still makes sense",
        text: [
          "Keep XML when the screen is finished and stable, when you depend on an SDK that only provides a View, or when a deadline is close and the team has not used Compose yet.",
        ],
      },
      {
        heading: "Mixing both",
        text: [
          "Use ComposeView to put Compose inside an existing XML screen, and AndroidView to put a classic View inside Compose. A comfortable path is to build new screens in Compose, then convert old ones only when you have to change them anyway.",
        ],
        code: "binding.composeView.setContent {\n    MaterialTheme {\n        OrderScreen(state)\n    }\n}",
      },
    ],
  },
  {
    id: "bundle-size",
    meta: "Performance · Jan 2026",
    title: "A Practical Guide to React Native Bundle Size",
    excerpt: "Measure first, then shrink your JavaScript, native code, and assets.",
    gradient: "linear-gradient(140deg,#4a2a0b,#1a1428)",
    icons: [
      { Icon: SiReact, color: "#61dafb" },
      { Icon: MdCompress, color: "#ffb74d" },
    ],
    sections: [
      {
        heading: "Two different sizes",
        text: [
          "People say \"bundle size\" for two things. The JavaScript bundle is your code plus your npm packages. The app size is what users download: that bundle, plus native libraries, images, and fonts. They need different fixes, so find out which one is your problem.",
        ],
      },
      {
        heading: "Measure before you cut",
        text: [
          "For JavaScript, use Expo Atlas in an Expo project, or react-native-bundle-visualizer in a CLI project. Both show which packages take the most space. For the app itself, open the release build in Android Studio with Build > Analyze APK.",
        ],
        code: "# Expo\nEXPO_ATLAS=true npx expo export\nnpx expo-atlas\n\n# React Native CLI\nnpx react-native-bundle-visualizer",
      },
      {
        heading: "Shrink the JavaScript",
        text: [
          "Look for large packages used for one small job. Common cases are a full date library for one format, all of lodash for one function, or several icon sets when you use one.",
          "Import only the part you need, because Metro does not remove unused code as aggressively as many web bundlers do by default.",
        ],
        code: "// pulls in the whole library\nimport { debounce } from \"lodash\";\n\n// pulls in one function\nimport debounce from \"lodash/debounce\";",
      },
      {
        heading: "Shrink the Android app",
        text: [
          "Publish an Android App Bundle (.aab). Google Play then sends each phone only the code and resources it needs, instead of every CPU architecture.",
          "Next, turn on R8 and resource shrinking for release builds. Test the release build carefully afterwards: libraries that use reflection may need keep rules, and the crash only appears in release.",
        ],
        code: "// android/app/build.gradle\nbuildTypes {\n    release {\n        minifyEnabled true\n        shrinkResources true\n    }\n}",
      },
      {
        heading: "Don't forget images",
        text: [
          "Images are often the easiest win. Convert large PNG photos to WebP, resize them to the size you really display, and load rarely seen images from the network.",
        ],
      },
      {
        heading: "Takeaway",
        text: [
          "Measure, fix the biggest item, and measure again. Write the size down for every release so that growth is noticed early.",
        ],
      },
    ],
  },
  {
    id: "learning-kotlin",
    meta: "Career · March 2025",
    title: "Native Kotlin for React Native Developers",
    excerpt:
      "Why understanding the native platform makes you a better RN engineer.",
    gradient: "linear-gradient(140deg,#3d1f6b,#141428)",
    icons: [
      { Icon: SiReact, color: "#61dafb" },
      { Icon: MdArrowForward, color: "#fff" },
      { Icon: SiKotlin, color: "#b18cff" },
    ],
    sections: [
      {
        heading: "Why bother with native?",
        text: [
          "You can build a lot in React Native without opening Android Studio. Then a Gradle build fails, a library crashes only in release, or a client needs an SDK that has no React Native package. At that point the answer is in native code.",
          "You don't need to become a full-time Android developer. You need enough to read a stack trace, change a config safely, and write a small module.",
        ],
      },
      {
        heading: "Kotlin will feel familiar",
        text: [
          "If you know TypeScript, much of Kotlin is easy to read. val is like const, var is like let, and the ?. and lambda syntax look almost the same. Data classes play the role of typed objects, and the Elvis operator ?: does the job of ??.",
        ],
        code: "data class User(val name: String, val email: String?)\n\nfun label(user: User): String =\n    user.email ?: \"No email for ${user.name}\"",
      },
      {
        heading: "From promises to coroutines",
        text: [
          "A suspend function is close to an async function, but there is no await keyword: calling it already waits. The new idea is scope. A coroutine belongs to something, such as a ViewModel, and is cancelled when its owner goes away. That removes a whole group of \"screen was already closed\" bugs.",
        ],
        code: "viewModelScope.launch {\n    val orders = repository.loadOrders()\n    _state.value = orders\n}",
      },
      {
        heading: "What to learn, in order",
        text: [
          "Start with Kotlin basics and null safety. Then learn the Activity lifecycle, which explains most \"it breaks when I return to the app\" issues. After that, runtime permissions and the manifest, then the basics of Gradle, and finally Jetpack Compose, which feels natural if you know React.",
        ],
      },
      {
        heading: "A good first project",
        text: [
          "Write a small native module for your own app, such as one that returns the battery level. It touches Kotlin, the build system, and the link to JavaScript, and it is small enough to finish in a weekend.",
        ],
      },
    ],
  },
  {
    id: "reanimated",
    meta: "Animation · Jan 2026",
    title: "Building Smooth Animations with Reanimated",
    excerpt: "A hands-on guide to gesture-driven UI on the UI thread.",
    gradient: "linear-gradient(140deg,#4a1a5c,#1a1640)",
    icons: [
      { Icon: MdAnimation, color: "#f0abfc" },
      { Icon: MdTouchApp, color: "#fff" },
    ],
    sections: [
      {
        heading: "Why animations stutter",
        text: [
          "At 60 frames per second you have about 16 milliseconds per frame. If an animation is driven from the JavaScript thread, it competes with rendering, API responses, and everything else your app does. One slow task and frames are dropped.",
          "Reanimated avoids this by running small functions, called worklets, on the UI thread. The animation keeps moving even when JavaScript is busy.",
        ],
      },
      {
        heading: "The three building blocks",
        text: [
          "A shared value holds a number both threads can use. useAnimatedStyle turns shared values into styles. Functions such as withSpring and withTiming describe how a value moves to its target.",
        ],
      },
      {
        heading: "Example: a card you can drag",
        text: [
          "This card follows the finger and springs back when released. It uses react-native-gesture-handler, and your app must be wrapped in GestureHandlerRootView.",
        ],
        code: "function DraggableCard() {\n  const x = useSharedValue(0);\n\n  const pan = Gesture.Pan()\n    .onUpdate((e) => {\n      x.value = e.translationX;\n    })\n    .onEnd(() => {\n      x.value = withSpring(0);\n    });\n\n  const style = useAnimatedStyle(() => ({\n    transform: [{ translateX: x.value }],\n  }));\n\n  return (\n    <GestureDetector gesture={pan}>\n      <Animated.View style={[styles.card, style]} />\n    </GestureDetector>\n  );\n}",
      },
      {
        heading: "Three habits that keep it smooth",
        text: [
          "Animate transform and opacity where you can, because changing width, height, or margins forces a new layout on each frame.",
          "Don't call setState in onUpdate. That brings the JavaScript thread back into every frame.",
          "Don't read a shared value while rendering. Read it inside a worklet or an animated style.",
        ],
      },
      {
        heading: "Moving from version 3 to 4",
        text: [
          "Reanimated 4 works only on the New Architecture. Worklets now live in a separate package, react-native-worklets, so the Babel plugin becomes react-native-worklets/plugin and must stay last in the list. runOnJS is deprecated in favour of scheduleOnRN, which takes the arguments directly.",
        ],
        code: "// Reanimated 3\nrunOnJS(onDismiss)(id);\n\n// Reanimated 4\nscheduleOnRN(onDismiss, id);",
      },
    ],
  },
  {
    id: "eas-fastlane",
    meta: "DevOps · May 2026",
    title: "Automating Releases with EAS Build & Fastlane",
    excerpt: "Two ways to replace manual store uploads with one command.",
    gradient: "linear-gradient(140deg,#0f2f5c,#101428)",
    icons: [
      { Icon: SiExpo, color: "#fff" },
      { Icon: MdRocketLaunch, color: "#ffb74d" },
      { Icon: SiFastlane, color: "#5b8cff" },
    ],
    sections: [
      {
        heading: "The problem with manual releases",
        text: [
          "A manual release is a list of small steps: raise the version code, find the keystore, build, upload, choose the track. Each is easy, and each can be forgotten. It also usually works on only one person's laptop.",
        ],
      },
      {
        heading: "Option 1: EAS",
        text: [
          "EAS builds your app in the cloud and can store your signing credentials. It suits Expo projects best, but works with bare React Native projects too. This eas.json raises the build number automatically and sends Android builds to the internal testing track.",
        ],
        code: "{\n  \"cli\": { \"appVersionSource\": \"remote\" },\n  \"build\": {\n    \"production\": { \"autoIncrement\": true }\n  },\n  \"submit\": {\n    \"production\": {\n      \"android\": { \"track\": \"internal\" }\n    }\n  }\n}",
      },
      {
        heading: "Then release with one command",
        text: [
          "You need a Google service account key for Play Store uploads, and Google requires the very first upload of a new app to be done by hand.",
        ],
        code: "eas build --platform android --profile production --auto-submit",
      },
      {
        heading: "Option 2: Fastlane",
        text: [
          "Fastlane runs on your own machine or CI server. You write the steps as a lane, which gives you full control and no dependency on a build service. In return, you look after the build machine and signing yourself.",
        ],
        code: "# android/fastlane/Fastfile\nplatform :android do\n  lane :internal do\n    gradle(task: \"bundle\", build_type: \"Release\")\n    upload_to_play_store(track: \"internal\")\n  end\nend",
      },
      {
        heading: "Which one?",
        text: [
          "Choose EAS if you use Expo or need iOS builds without owning a Mac. Choose Fastlane if you already have a CI server or a purely native app.",
          "Either way, release to the internal track first and promote the same build after testing. Keep keystores and service account keys out of Git, and use your CI's secret storage instead.",
        ],
      },
    ],
  },
];
