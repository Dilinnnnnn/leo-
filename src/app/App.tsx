import { BrowserRouter, Route, Routes } from "react-router";
import DashboardScreen from "./components/screens/DashboardScreen";
import GamesScreen from "./components/screens/GamesScreen";
import GamificationScreen from "./components/screens/GamificationScreen";
import LettersScreen from "./components/screens/LettersScreen";
import LoginScreen from "./components/screens/LoginScreen";
import OfflineScreen from "./components/screens/OfflineScreen";
import ProfileScreen from "./components/screens/ProfileScreen";
import ResultsScreen from "./components/screens/ResultsScreen";
import VoiceScreen from "./components/screens/VoiceScreen";
import WelcomeScreen from "./components/screens/WelcomeScreen";
import WordsScreen from "./components/screens/WordsScreen";
import WritingScreen from "./components/screens/WritingScreen";

export default function App() {
  return (
    <BrowserRouter>
      <div className="size-full bg-gray-50">
        <div className="max-w-md mx-auto h-full shadow-2xl">
          <Routes>
            <Route path="/" element={<WelcomeScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/dashboard" element={<DashboardScreen />} />
            <Route path="/letters" element={<LettersScreen />} />
            <Route path="/words" element={<WordsScreen />} />
            <Route path="/writing" element={<WritingScreen />} />
            <Route path="/voice" element={<VoiceScreen />} />
            <Route path="/games" element={<GamesScreen />} />
            <Route path="/gamification" element={<GamificationScreen />} />
            <Route path="/results" element={<ResultsScreen />} />
            <Route path="/profile" element={<ProfileScreen />} />
            <Route path="/offline" element={<OfflineScreen />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}