import React, { useEffect, useState } from "react";
import {
  Heading,
  Box,
  Select,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import pattern from "../assets/couldbegood/03355b_ccff82c916294d3e83a8d81437ae7f3e~mv2.png";
import {
  MapContainer,
  TileLayer,
  Marker,
  Tooltip,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import locationsImport from "../services/locations";

// Leaflet's default marker looks up its images by a relative URL that breaks under Vite,
// so point it at the bundled files explicitly.
const markerIconConfig = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  tooltipAnchor: [12, -28],
  shadowSize: [41, 41],
});

// MapContainer only reads center/zoom on mount; this moves the map when the selection changes.
const MapView = ({
  center,
  zoom,
}: {
  center: { lat: number; lng: number };
  zoom: number;
}) => {
  const map = useMap();
  useEffect(() => {
    map.setView([center.lat, center.lng], zoom);
  }, [map, center.lat, center.lng, zoom]);
  return null;
};

interface Location {
  id: number;
  locationName?: string;
  name?: string;
  mail?: string;
  lat: number;
  lng: number;
}

const Locations = () => {
  const isLargeScreen = useBreakpointValue({ base: false, md: true });
  const googleMapSize = useBreakpointValue({ base: "370px", md: "400px" });
  const locations: Location[] = locationsImport;

  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null,
  );
  const baseLocation = {
    id: -1,
    lat: 31.5,
    lng: 34.8516,
  };
  const [center, setCenter] = useState({ lat: 31.5, lng: 34.8516 }); // Default center in Israel
  const [zoom, setZoom] = useState(7);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = event.target.value;
    const location = locations.find(
      (location) => location.locationName === selectedValue,
    );
    if (location) {
      setSelectedLocation(location);
      setCenter({ lat: location.lat, lng: location.lng });
      setZoom(15);
    } else {
      setSelectedLocation(baseLocation);
      setCenter({ lat: baseLocation.lat, lng: baseLocation.lng });
      setZoom(7);
    }
  };
  const mapContainerStyle = {
    width: googleMapSize, // use breakpoint value
    height: googleMapSize, // use breakpoint value
  };

  return (
    <Box
      h="100vh"
      display="flex"
      alignItems="center"
      flexDirection="column"
      pt={isLargeScreen ? "140px" : "100px"}
      backgroundImage={`url(${pattern})`}
      backgroundPosition="center"
      backgroundSize="contain"
      backgroundRepeat="repeat"
      backgroundColor="gray.200"
    >
      <Box
        mt={isLargeScreen ? "110px" : 0}
        maxW="1000px"
        padding={{ lg: "50px 70px 50px 70px", base: "40px" }}
        border="white solid 1px"
        borderRadius={isLargeScreen ? "20px" : 0}
        backgroundColor="gray.100"
        boxShadow="rgba(0, 0, 0, 0.4) 0px 30px 90px;"
        display="flex"
        flexDirection={{ base: "column-reverse", md: "row" }}
        alignItems={{ base: "center", md: "flex-start" }}
      >
        <Box
          borderRadius={isLargeScreen ? "10px" : 0}
          minH={isLargeScreen ? "430px" : ""}
          overflow="hidden"
          mt={isLargeScreen ? "0" : "40px"}
          mr={{ md: "80px", base: "0" }}
          mb={{ base: "30px", md: "0" }}
        >
          <MapContainer
            center={[center.lat, center.lng]}
            zoom={zoom}
            style={mapContainerStyle}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapView center={center} zoom={zoom} />
            {locations.map((location) => (
              <Marker
                key={location.id}
                position={[location.lat, location.lng]}
                icon={markerIconConfig}
              >
                {location.locationName && (
                  <Tooltip>{location.locationName}</Tooltip>
                )}
              </Marker>
            ))}
          </MapContainer>
        </Box>
        <Box flex="1">
          <Heading
            fontSize="xxx-large"
            css={{ direction: "rtl" }}
            mb="30px"
            pb="30px"
            borderBottom="black dashed 5px"
          >
            <Box as="span" color="#3BC402">
              מיקומי{" "}
            </Box>
            <Box as="span" color="#3AB9FF">
              מהנדסי
            </Box>{" "}
            <Box as="span" color="#FF0004">
              הדור הבא
            </Box>{" "}
          </Heading>
          <Box
            textAlign="right"
            display="flex"
            flexDirection="column"
            alignItems="flex-end"
          >
            <label htmlFor="selector">
              <Text color="gray">*בחר מיקום</Text>
            </label>
            <Select
              id="selector"
              placeholder="בחר סניף"
              onChange={handleChange}
              mb={2}
              w="300px"
            >
              {locations.map((location) => (
                <option key={location.id} value={location.locationName}>
                  {location.locationName}
                </option>
              ))}
            </Select>
          </Box>

          {selectedLocation && (
            <Box textAlign="right" css={{ direction: "rtl" }} mt={4}>
              <Text fontSize="30px" mb={5} fontWeight="bold">
                {selectedLocation.locationName}
              </Text>
              <Text mb={5}>
                {selectedLocation.name === undefined
                  ? ""
                  : "שם: " + selectedLocation.name}
              </Text>
              <Text mb={5}>
                {selectedLocation.mail == undefined
                  ? ""
                  : "מייל: " + selectedLocation.mail}
              </Text>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default Locations;
