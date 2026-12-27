import {
  HStack,
  Box,
  Image,
  Heading,
  Text,
  useBreakpointValue,
  Button,
} from "@chakra-ui/react";
import React from "react";
import ContactUsForm from "./ContactUsForm";
import backgroundImage from "../assets/about-us-src/03355b_ff1bfdca7dd548b788c9c3e216df74c1~mv2.webp";
// Recompressed copy of "about-us-src/03355b_7289b0002acc41adbe80677461a5f07c~mv2 (1).webp" (1.1MB -> 140KB).
import image from "../assets/optimized/contact-kids.webp";

const ContactUsFooter = () => {
  const isLargeScreen = useBreakpointValue({ base: false, lg: true });

  return (
    <HStack
      spacing={0}
      width="100%"
      height="1000px"
      display="flex"
      flexDirection={isLargeScreen ? "row" : "column-reverse"}
    >
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        backgroundImage={`url(${backgroundImage})`}
        backgroundPosition="center"
        backgroundSize="cover"
        backgroundRepeat="no-repeat"
        flex="1"
        flexDirection="column"
        minW={isLargeScreen ? "500px" : "100%"}
        height="100%"
      >
        <Box
          css={{
            direction: "rtl",
            display: "flex",
            flexDirection: "column",
            alignItems: "start",
          }}
          pt={isLargeScreen ? "" : "100px"}
        >
          <Heading color="#3AB9FF">אז למה אתם מחכים?</Heading>
          <Heading color="#3BC402" mb="20px">
            הצטרפו למשפחה שלנו!
          </Heading>
          <Text textAlign="right" color="#3AB9FF" marginBottom={"5px"}>
            יצירת קשר
          </Text>
          <Button
            backgroundColor={"transparent"}
            variant={"text"}
            as="a"
            href="mailto:nextengi.office@gmail.com"
          >
            <Text
              textAlign="right"
              color="#3AB9FF"
              whiteSpace="pre-line"
              lineHeight="1.5"
            >{`רשת מהנדסי הדור הבא
              מייל: nextengi.office@gmail.com`}</Text>
          </Button>
          <Button
            as="a"
            href="tel:03-303-5959"
            variant={"text"}
            textAlign="right"
            color="#3AB9FF"
            whiteSpace="pre-line"
          >{`טלפון: 03-303-5959`}</Button>
        </Box>
        <ContactUsForm />
      </Box>
      {isLargeScreen && (
        <Image
          src={image}
          loading="lazy"
          htmlWidth="952"
          htmlHeight="1255"
          alt="מהנדסי הדור הבא ילדים נהנים בחוג"
          flexShrink={1}
          flex="1"
          maxW="50%"
          height="100%"
          objectFit="cover"
        />
      )}
    </HStack>
  );
};

export default ContactUsFooter;
