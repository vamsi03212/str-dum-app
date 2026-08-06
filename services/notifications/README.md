# Stryk Notification Service

Reusable, standalone push + local notification module for Expo apps.

---

## 📦 Dependencies

Install these in any Expo project to use this service:

```bash
npx expo install expo-notifications expo-device expo-constants
```

| Package | Version (SDK 54) | Purpose |
|---|---|---|
| `expo-notifications` | ~0.30.x | Push + local notification scheduling, listeners |
| `expo-device` | ~7.0.x | Detect real device vs simulator |
| `expo-constants` | ~18.0.x | Read EAS project ID for push token |

---

## 📁 Folder Structure

```
services/
  notifications/
    index.ts               ← Barrel export (import from here)
    types.ts               ← All TypeScript types
    NotificationService.ts ← Core reusable service

features/
  notifications/
    hooks/
      useNotificationSetup.ts  ← Root-level hook (call once in _layout)
      useNotificationStore.ts  ← Zustand store (token, list, mark-read)
      useNotifications.ts      ← Legacy hook (replaced by store)
    components/
      NotificationItem.tsx     ← UI card for each notification
    types/
      index.ts                 ← NotificationItemData type

app/
  (root)/
    notifications.tsx          ← In-app notification list screen
    notification-test.tsx      ← 🧪 Developer testing screen
```

---

## ⚡ Quick Start (in this app)

`useNotificationSetup()` is already called in `app/_layout.tsx`.  
On **first launch**, the app will:
1. Ask for notification permission
2. Fetch Expo Push Token (on real devices only)
3. Log token to console

### View the push token
```
[Stryk Notifications] Push Token: ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]
```

---

## 🧪 Testing Notifications

Navigate to the test screen:
```tsx
router.push("/notification-test");
```

Or add a temporary button in settings/home:
```tsx
<Button onPress={() => router.push("/notification-test")} title="Notification Test" />
```

The test screen lets you:
- ✅ Fire each notification type (2s delay)
- 📋 List pending notifications
- ✅ Mark all as read
- 🗑 Cancel specific / all pending
- 🔢 Clear badge count

---

## 🔥 Using the Service Directly

```ts
import { NotificationService } from "@/services/notifications";

// Schedule a local notification
await NotificationService.scheduleLocal({
  title: "Booking Confirmed ✅",
  body: "Your appointment is tomorrow at 10 AM",
  payload: { type: "booking", route: "/booking-details" },
  delaySeconds: 3,
});

// Listen for foreground notifications
const unsub = NotificationService.onForeground((notification) => {
  console.log("Received:", notification.request.content.title);
});
// cleanup:
unsub();

// Listen for taps
const unsubTap = NotificationService.onResponse((response) => {
  const payload = response.notification.request.content.data;
  router.push(payload.route);
});
```

---

## 📱 Sending Real Push Notifications (Backend)

Once the app sends the token to your backend, you can trigger pushes via the **Expo Push API**:

```bash
POST https://exp.host/--/api/v2/push/send
Content-Type: application/json

{
  "to": "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]",
  "title": "New Booking! 📅",
  "body": "You have a new appointment request.",
  "data": {
    "type": "booking",
    "route": "/notifications"
  },
  "sound": "default",
  "badge": 1
}
```

### Node.js backend example:
```js
const { Expo } = require('expo-server-sdk');
const expo = new Expo();

const messages = [{
  to: "ExponentPushToken[xxxxxxxxxxxxxxxxxxxxxx]",
  sound: 'default',
  title: 'Booking Confirmed',
  body: 'Your appointment is confirmed.',
  data: { type: 'booking', route: '/notifications' },
}];

const chunks = expo.chunkPushNotifications(messages);
for (const chunk of chunks) {
  await expo.sendPushNotificationsAsync(chunk);
}
```

Backend npm package: `npm install expo-server-sdk`

---

## 🔁 Reusing in Another App

1. Copy `services/notifications/` folder into new project
2. Install deps: `npx expo install expo-notifications expo-device expo-constants`
3. Add to `app.json`:
   ```json
   "plugins": ["expo-notifications"]
   ```
4. Copy `features/notifications/hooks/useNotificationSetup.ts` and `useNotificationStore.ts`
5. Call `useNotificationSetup()` in your root `_layout.tsx`
6. Done ✅

---

## 🔔 Notification Channels / Types

| Type | Icon | Use case |
|---|---|---|
| `booking` | 📅 Calendar | Appointment confirmations |
| `promo` | 🏷 Tag | Offers, discounts |
| `payment` | 💳 CreditCard | Payment success/failure |
| `reminder` | 🔔 Bell | Appointment reminders |
| `chat` | 💬 MessageCircle | New messages |
| `system` | ℹ️ Info | General updates |
