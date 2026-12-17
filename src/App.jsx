import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { PaginaInicio } from "./pages/PaginaInicio";
import { PaginaNosotros } from "./pages/PaginaNosotros";
import { PaginaServicios } from "./pages/PaginaServicios";
import { PaginaContactanos } from "./pages/PaginaContactanos";
import { ScrollToTop } from "./components/ScrollToTop";  
import { PaginaServicios2 } from "./pages/PaginaServicios2";
import { PaginaServicios3 } from "./pages/PaginaServicios3";
import { PaginaEventos  } from "./pages/PaginaEventos";
import { PaginaUni  } from "./pages/PaginaUni";
import { PaginaLibros  } from "./pages/PaginaLibros";
import { PaginaEntrevista  } from "./pages/PaginaEntrevista";
import { PaginaNLS  } from "./pages/PaginaNLS";
import { PaginaConversaciones } from "./pages/PaginaConversaciones";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <main>
        <Routes>
          {/* Ruta para / redirige a /inicio */}
          <Route path="/" element={<Navigate to="/inicio" replace />} />

          {/* Rutas de las páginas */}
          <Route path="/inicio" element={<PaginaInicio />} />
          <Route path="/nosotros" element={<PaginaNosotros />} />
          <Route path="/servicios" element={<PaginaServicios />} />
          <Route path="/servicios2" element={<PaginaServicios2 />} />
          <Route path="/servicios3" element={<PaginaServicios3 />} />
          <Route path="/contactos" element={<PaginaContactanos />} />
          <Route path="/eventos" element={<PaginaEventos  />} />
          <Route path="/universidades" element={<PaginaUni  />} />
          <Route path="/libros" element={<PaginaLibros  />} />
          <Route path="/entrevistas" element={<PaginaEntrevista  />} />
          <Route path="/nls" element={<PaginaNLS  />} />
          <Route
            path="/nuevas-conversaciones-alucinantes"
            element={<PaginaConversaciones />}
          />

          {/* Ruta para páginas no definidas */}
          <Route path="*" element={<Navigate to="/inicio" replace />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
