# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.

## Selector that breals
- Returning a new object from a Zustand selector on every render causes an infinite re-render loop because Object.is considers each new object different, even when its contents remain unchanged. This can be prevented by using separate selectors or useShallow.

## Features

| Feature | Description |
| :--- | :--- |
| **Global store** | Synchronize workout data across screens using Zustand. |
| **Data saved on device** | Local data, no more fake server calls |
| **Forgot to add previous ones, will add** | - |



<<<<<<< HEAD
| Field | Input | Keyboard | Rule |
|---|---|---|---|
| Workout name | text | default | required |
| Duration | number | numeric | required |
| Reps | number | numeric | required |
| Weight | number | decimal-pad | required |

| State | Who needs it | Where it lives |
|---|---|---|
| values (including exercises, sets and intensity) | Workout form | Local useState in WorkoutForm |
| refreshing | only the list | local useState |
| showErrors, saving, saveError | Workout form | Local useState in WorkoutForm |
| the workouts | lists, details, edit modal and profile statistics | global Zustand store |
| loading status of workouts | every screen that shows workouts | global store |
| selectedWorkout | workout details and edit modal | 	Selected from the global store using useWorkout(id) |
| light or dark mode | every screen | device settings through useColorScheme|
| attempt | workout list | Removed and replaced by the store's load action |


=======
## Screenshot of tabs:
<img width="944" height="2042" alt="cd7e2529-aa75-45df-a27d-e117818e4546" src="https://github.com/user-attachments/assets/7e81f6e0-3407-4eb7-bd22-c6a4722e41d9" />
<img width="944" height="2042" alt="09247a2e-765e-47fe-b5f2-fe6d8cd36994" src="https://github.com/user-attachments/assets/3876bd5b-0848-483a-9e45-fbcaa66eef4a" />
<img width="944" height="2042" alt="89f9670c-da90-4dd6-aa54-4efdc4f7935d" src="https://github.com/user-attachments/assets/726ce030-d40c-4272-9893-f9b9e921cdca" />

>>>>>>> ce2f1a1e677c128895f94c42a2376f772c51e55d

## Saved on the device 

| State | Saved | Reason |
|---|---|---|
| workouts | yes | User enters all the data related to workouts. | 
| refreshing | no | Temporary state used during refreshing. |
| profile statistics | no | All values on the profile tab are derived from already existing workout data. |
| workout filtering | no | Derived value from original workout list, only used in workout list screen. |
| form values | no | Temporary input values until the form is submitted. |
| showError, saving, saveError | no |Temporary UI states used while completing the form. |
| status | no | Temporary loading state that will be removed. |
| hydrated | no | Must start as false on every application startup. |
| selectedWorkout | no | Retrieved from the workut list using workout's id |
| Light or dark mode | no | Determined by device's appereance settings |
