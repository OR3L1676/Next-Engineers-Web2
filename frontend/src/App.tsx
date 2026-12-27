import {
  Grid,
  GridItem,
  ChakraProvider,
  Button,
  Center,
  Spinner,
} from "@chakra-ui/react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./components/NavBar";
import Hero2 from "./components/Hero2";
import Hero3 from "./components/Hero3";
import CardGrid from "./components/CardGrid";
import HeroVideo from "./components/HeroVideo";
import Hero4 from "./components/Hero4";
import ContactUsFooter from "./components/ContactUsFooter";
import PrivateRoute from "./components/PrivateRoute";

// Inner pages are split into their own chunks, so the home page doesn't download their code.
const Plans = lazy(() => import("./pages/Plans"));
const Locations = lazy(() => import("./pages/Locations"));
const Franchisees = lazy(() => import("./pages/franchisees/Franchisees"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const KidsClub = lazy(() => import("./pages/KidsClub"));
const Required = lazy(() => import("./pages/required/Required"));
const Workshops = lazy(() => import("./pages/workshops/Workshops"));

const PageFallback = () => (
  <Center minH="60vh">
    <Spinner size="xl" color="#3AB9FF" />
  </Center>
);

const App = () => {
  const [isConnectKidsClub, setIsConnectKidsClub] = useState<Boolean>(Boolean);
  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "ease",
      once: false,
    });
  }, []);

  return (
    <ChakraProvider>
      <Router>
        <Grid fontFamily="sans-serif" templateAreas={`"nav" "main" "footer"`}>
          <GridItem area={"nav"}>
            <Navbar
              onConnectedKidClub={(isConnectKidsClub: Boolean) => {
                setIsConnectKidsClub(isConnectKidsClub);
              }}
            />
          </GridItem>
          <GridItem area={"main"}>
            <Suspense fallback={<PageFallback />}>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Hero2 />
                      <Hero3 />
                      <CardGrid />
                      <Hero4 />
                      <HeroVideo />
                      <ContactUsFooter />
                    </>
                  }
                />
                <Route path="/Plans" element={<Plans />} />
                <Route path="/Locations" element={<Locations />} />
                <Route path="/Franchisees" element={<Franchisees />} />
                <Route path="/Required" element={<Required />} />
                <Route path="/Workshops" element={<Workshops />} />
                <Route path="/AboutUs" element={<AboutUs />} />
                <Route
                  path="/KidsClub"
                  element={
                    <PrivateRoute isAllowed={isConnectKidsClub}>
                      <KidsClub />
                    </PrivateRoute>
                  }
                />
              </Routes>
            </Suspense>
          </GridItem>
          <GridItem area={"footer"}></GridItem>
        </Grid>
      </Router>
    </ChakraProvider>
  );
};

export default App;
