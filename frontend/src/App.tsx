import { Toaster } from "sonner";
import Index from "./pages/Index";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <ErrorBoundary>
      <Index />
      <Toaster position="top-center" expand={false} richColors />
    </ErrorBoundary>
  );
}

export default App;
