/**
* @format
*/

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import './src/Utils/NotificationHandler';
const AppWithNavigation = () => (
    <App />
);

// Register the wrapped component
AppRegistry.registerComponent(appName, () => AppWithNavigation);