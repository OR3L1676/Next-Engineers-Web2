import pattern from "../assets/couldbegood/03355b_ccff82c916294d3e83a8d81437ae7f3e~mv2.png";
import movingModelVideo from "../assets/optimized/moving-model.webm";
import movingModelImage from "../assets/optimized/moving-model.webp";
import {
  Box,
  Image,
  Heading,
  useBreakpointValue,
  Text,
  chakra,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";

// The model animation has a transparent background (it sits on the pattern).
// Chrome, Edge, Firefox and Android get a ~1MB VP9 video with an alpha channel.
// Safari, and every browser on iOS (they all use WebKit), ignore VP9 alpha and would
// draw an opaque box, so they get the animated WebP (~4MB) instead.
const canPlayVp9Alpha = () => {
  const ua = navigator.userAgent;
  const isWebKitOnly =
    /AppleWebKit/.test(ua) && !/Chrome|Chromium|Android/.test(ua);
  return (
    !isWebKitOnly &&
    document.createElement("video").canPlayType('video/webm; codecs="vp9"') !== ""
  );
};

const Hero3 = () => {
  const isLargeScreen = useBreakpointValue({ base: false, md: true });
  const [useVideo] = useState(canPlayVp9Alpha);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  // Don't download the video until it is about to scroll into view.
  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [useVideo]);

  const modelProps = {
    maxW: isLargeScreen ? "700px" : "100%",
    minW: isLargeScreen ? "300px" : "100%",
    style: { width: "100%", height: "100%", objectFit: "cover" as const },
    px: isLargeScreen ? "0" : "50px",
    pl: isLargeScreen ? "100px" : "50px",
  };

  return (
    <>
      <Box
        display="flex"
        flexDirection={isLargeScreen ? "row" : "column-reverse"}
        justifyContent="space-between"
        alignItems="center"
        bg="gray.200"
        width="100%"
        py={10}
        pr={isLargeScreen ? { lg: "140px", md: "60px", sm: "80px" } : 0}
        backgroundImage={`url(${pattern})`}
        backgroundPosition="center"
        backgroundSize="contain"
        backgroundRepeat="repeat"
      >
        {useVideo ? (
          <chakra.video
            ref={videoRef}
            {...modelProps}
            src={isNearViewport ? movingModelVideo : undefined}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            // Reserve the square space before the video loads (no layout jump).
            sx={{ aspectRatio: "auto 1 / 1" }}
          />
        ) : (
          <Image
            {...modelProps}
            src={movingModelImage}
            loading="lazy"
            decoding="async"
            htmlWidth="600"
            htmlHeight="600"
          />
        )}
        <Box
          dir="auto"
          minW="280px"
          maxW="700px"
          textAlign={isLargeScreen ? "right" : "center"}
          flex="1"
          ml={isLargeScreen ? 10 : 0}
          px={isLargeScreen ? "0" : "30px"}
        >
          <Heading
            fontSize={isLargeScreen ? "xxx-large" : "xx-large"}
            color="#3AB9FF"
            mb={5}
          >
            שפרו את הידע ואת כישורי הלמידה של ילדיכם באמצעות תוכניות מהנדסי הדור
            הבא
          </Heading>
          <Text fontSize="large" textAlign="justify" color="black">
            שיטת ההוראה הייחודית שפיתחנו, מאפשרת לילדים ללמוד בכיף ולשפר
            מיומנויות. בתוכניות שלנו הילדים לומדים יסודות בפיזיקה, הנדסה
            ומתמטיקה (STEAM) , ועוד המון תחומים חשובים ומעניינים. אנו מספקים
            לתלמידים שלנו הזדמנות ייחודית ליישם את עקרונות לימודי STEAM בצורה
            מעשית ויצירתית. התלמידים שלנו מתכננים בונים ומתנסים עם מבנים
            ומנגנונים שונים, המאפשרים להם לחקור פתרון בעיות בעולם האמיתי ולפתח
            חשיבה ביקורתית. גישה מעשית זו לא רק משפרת את הידע האקדמי אלא גם
            מטפחת יצירתיות, עבודת צוות ומיומנויות תקשורת. חינוך STEAM מעורר
            השראה בתלמידים להפוך ללומדים נלהבים ובעלי מוטיבציה עצמית, ומכין אותם
            לאתגרים של עולם יותר ויותר מונע טכנולוגיה. אנו פרוסים במאות מרכזי
            לימוד בישראל, כגון מרכזים קהילתיים, בתי ספר וצהרונים. התוכניות שלנו
            מיועדות לתלמידים מגילאי 4 עד 12 שנים.
          </Text>
        </Box>
      </Box>
    </>
  );
};

export default Hero3;
