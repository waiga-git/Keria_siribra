
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProgressProvider } from "@/contexts/ProgressContext";
import Index from "@/pages/Index";
import Progress from "./pages/Progress";
import Lessons from "./pages/Lessons";
import LessonDetail from "./pages/LessonDetail";
import Games from "./pages/Games";
import Coder from "./pages/Coder";
import About from "./pages/About";
import Auth from "./pages/Auth";
import TestComponents from "./pages/TestComponents";
import TestProgress from "./pages/TestProgress";
import TestProgressSimple from "./pages/TestProgressSimple";


const App = () => (
  <AuthProvider>
    <ProgressProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/lessons" element={<Lessons />} />
          <Route path="/lessons/:id" element={<LessonDetail />} />
          <Route path="/games" element={<Games />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/coder" element={<Coder />} />
          <Route path="/about" element={<About />} />
          <Route path="/auth" element={<Auth />} />
                          <Route path="/test" element={<TestComponents />} />
                <Route path="/test-progress" element={<TestProgress />} />
                <Route path="/test-simple" element={<TestProgressSimple />} />
                <Route path="*" element={<div>❌ Page non trouvée</div>} />
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  </AuthProvider>
);

export default App;
