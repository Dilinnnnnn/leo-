import { BrowserRouter, Routes, Route } from "react-router";
import WelcomeScreen from "./components/screens/WelcomeScreen";
import LoginScreen from "./components/screens/LoginScreen";
import DashboardScreen from "./components/screens/DashboardScreen";
import LettersScreen from "./components/screens/LettersScreen";
import WordsScreen from "./components/screens/WordsScreen";
import WritingScreen from "./components/screens/WritingScreen";
import VoiceScreen from "./components/screens/VoiceScreen";
import GamificationScreen from "./components/screens/GamificationScreen";
import ResultsScreen from "./components/screens/ResultsScreen";
import ProfileScreen from "./components/screens/ProfileScreen";
import OfflineScreen from "./components/screens/OfflineScreen";
import GamesScreen from "./components/screens/GamesScreen";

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