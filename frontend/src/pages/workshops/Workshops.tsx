import {
  Box,
  Grid,
  Heading,
  Image,
  Text,
  useBreakpointValue,
} from "@chakra-ui/react";
import pattern from "../../assets/couldbegood/03355b_ccff82c916294d3e83a8d81437ae7f3e~mv2.png";
import ContactUsFooter from "../../components/ContactUsFooter";

// Photos and round badges are taken from the English workshops page
// (nextengineers.com/workshops). The badges still carry English text –
// replace them with the Hebrew versions when available.
import steamPhoto from "../../assets/optimized/workshops/steam-photo.webp";
import steamBadge from "../../assets/optimized/workshops/steam-badge.webp";
import campsPhoto from "../../assets/optimized/workshops/camps-photo.webp";
import campsBadge from "../../assets/optimized/workshops/camps-badge.webp";
import birthdaysPhoto from "../../assets/optimized/workshops/birthdays-photo.webp";
import birthdaysBadge from "../../assets/optimized/workshops/birthdays-badge.webp";
import goldenPhoto from "../../assets/optimized/workshops/golden-photo.webp";
import goldenBadge from "../../assets/optimized/workshops/golden-badge.webp";
import dreamPhoto from "../../assets/optimized/workshops/dream-photo.webp";
import dreamBadge from "../../assets/optimized/workshops/dream-badge.webp";
import teamworkPhoto from "../../assets/optimized/workshops/teamwork-photo.webp";
import teamworkBadge from "../../assets/optimized/workshops/teamwork-badge.webp";

// The workshops video from the English page. Swap the id for the Hebrew video when there is one.
const YOUTUBE_VIDEO_ID = "E4yhAqNaBUw";

const backgroundColor = "#3AB9FF";

interface Workshop {
  title: string;
  text: string;
  photo: string;
  photoAlt: string;
  badge: string;
  // Photo with a transparent background, shown on blue (like the English page).
  photoOnBlue?: boolean;
}

const workshops: Workshop[] = [
  {
    title: "סדנאות STEAM",
    text: "סדנאות ה-STEAM החינוכיות שלנו מציעות מגוון רחב של נושאים שנועדו לשלב את הילדים בחוויות למידה מעשיות. מדגמים הנדסיים ועד מדעי הסביבה ואמנות יצירתית – כל סדנה משלבת מדע, טכנולוגיה, הנדסה, אמנות ומתמטיקה כדי לעורר חדשנות וחשיבה ביקורתית. הסדנאות מותאמות לקבוצות גיל שונות ומספקות סביבה דינמית ואינטראקטיבית, שבה התלמידים חוקרים את תחומי העניין שלהם ומפתחים מיומנויות חדשות בעבודה משותפת. אנו מציעים גם סדנאות ייחודיות שבהן הורים וילדים לומדים יחד, ומחזקים את הקשר ביניהם דרך חקירה ויצירה משותפת.",
    photo: steamPhoto,
    photoAlt: "ילד וילדה בונים דגם הנדסי בסדנת STEAM",
    badge: steamBadge,
  },
  {
    title: "קייטנות",
    text: "הקייטנות שלנו מותאמות לתקופות החופשה ומציעות שילוב ייחודי של ריגוש, הנאה ואתגר לצד מדע והנדסה. אנו מציעים אפשרויות גמישות המתאימות לצרכים שונים – מסדנאות בודדות ועד קייטנות מקיפות של כמה ימים. הקייטנות נועדו להכניס את המשתתפים לעולם המרתק של STEAM: בין אם בסדנה בודדת ובין אם בקייטנה ארוכה, המשתתפים חוקרים נושאים מגוונים, מפתחים מיומנויות חדשות ונהנים מסביבה דינמית ומעניינת המשלבת למידה והנאה.",
    photo: campsPhoto,
    photoAlt: "ילדים בקייטנה של מהנדסי הדור הבא",
    badge: campsBadge,
  },
  {
    title: "ימי הולדת",
    text: "מסיבות יום ההולדת המיוחדות שלנו מעניקות לילדים חוויה משמחת ומרגשת. ילד או ילדת יום ההולדת בוחרים מראש את הדגם שהילדים יבנו, מתוך מגוון נושאים שפיתחנו במיוחד לימי הולדת. המסיבות כוללות את כל מה שצריך לחגיגה מושלמת: משחקי חברה, סדנה מאתגרת לבניית דגם ממונע מרהיב, טקס עוגה, מוזיקה, הנחיה מקצועית ושקיות הפתעה.",
    photo: birthdaysPhoto,
    photoAlt: "ילדים חוגגים יום הולדת הנדסי",
    badge: birthdaysBadge,
  },
  {
    title: "גיל הזהב",
    text: 'תוכנית "גיל הזהב" שלנו מיועדת במיוחד לבני הגיל השלישי ומעניקה חוויה מעשירה ומעניינת. הסדנאות מותאמות לתחומי העניין וליכולות של המשתתפים, ומזמנות הזדמנויות ללמידה לאורך החיים, ליצירתיות ולמפגש חברתי. באמצעות פעילויות מעשיות ופרויקטים משותפים, המשתתפים רוכשים מיומנויות חדשות, מאתגרים את החשיבה ונהנים מקשרים משמעותיים בסביבה תומכת וידידותית.',
    photo: goldenPhoto,
    photoAlt: "משתתפת בתוכנית גיל הזהב מחזיקה דגם שבנתה",
    badge: goldenBadge,
    photoOnBlue: true,
  },
  {
    title: "בוני החלומות",
    text: 'תוכנית "בוני החלומות" שלנו תוכננה בקפידה עבור אנשים עם מוגבלויות, ומציעה סביבה תומכת ומכילה שבה המשתתפים חוקרים את גישת ה-STEAM. הסדנאות מותאמות לצרכים וליכולות מגוונים, ומעניקות הזדמנויות לביטוי יצירתי, לפיתוח מיומנויות ולהישגים אישיים. באמצעות פרויקטים מעשיים ופעילויות משותפות, המשתתפים בונים ביטחון, מתחברים לאחרים ומגלים את הפוטנציאל שלהם בסביבה מטפחת ומעצימה.',
    photo: dreamPhoto,
    photoAlt: "משתתף בתוכנית בוני החלומות בונה דגם",
    badge: dreamBadge,
  },
  {
    title: "עבודת צוות",
    text: "התוכניות שלנו למפגשים חברתיים, כמו ימי גיבוש וסדנאות לחברות ולארגונים, נועדו לטפח שיתוף פעולה, יצירתיות ותקשורת. בשילוב אלמנטים של STEAM, התוכניות מציעות חוויות מעניינות ואינטראקטיביות שמחברות בין אנשים בסביבה מהנה ופורייה. בין אם באמצעות פרויקטים מעשיים, אתגרי פתרון בעיות או פעילויות יצירתיות – המשתתפים מחזקים את כישורי העבודה בצוות, יוצרים קשרים ונהנים מחוויה בלתי נשכחת המקדמת אחדות וחדשנות.",
    photo: teamworkPhoto,
    photoAlt: "צוות עובדים בונה דגמים בסדנת גיבוש",
    badge: teamworkBadge,
  },
];

const Workshops = () => {
  const isLargeScreen = useBreakpointValue({ base: false, md: true });

  return (
    <Box dir="rtl">
      {/* Header: title, intro line and the workshops video on the blue pattern */}
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        textAlign="center"
        color="white"
        pt={isLargeScreen ? "140px" : "100px"}
        pb={isLargeScreen ? "25px" : "30px"}
        px={isLargeScreen ? 0 : "20px"}
        background={`linear-gradient(${backgroundColor}, ${backgroundColor}), url(${pattern})`}
        backgroundBlendMode="overlay"
        backgroundPosition="center"
        backgroundSize="contain"
        backgroundRepeat="repeat"
      >
        <Heading fontSize={isLargeScreen ? "60px" : "xxx-large"} mb={8}>
          הסדנאות שלנו
        </Heading>
        <Text fontSize="large" mb={6}>
          בנוסף לתוכניות הלימוד השנתיות והשוטפות שלנו, אנו מציעים פעילויות
          נוספות:
        </Text>
        <Box
          width="100%"
          maxW="700px"
          aspectRatio="16 / 9"
          boxShadow="rgba(0, 0, 0, 0.15) 0px 15px 25px, rgba(0, 0, 0, 0.05) 0px 5px 10px"
        >
          <iframe
            src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}`}
            title="מהנדסי הדור הבא - הסדנאות שלנו"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              border: 0,
            }}
          />
        </Box>
      </Box>

      {/* Workshops: full-width rows, photo and text alternate sides */}
      {workshops.map((workshop, index) => (
        <Grid
          key={workshop.title}
          templateColumns={isLargeScreen ? "1fr 1fr" : "1fr"}
        >
          <Box
            order={isLargeScreen && index % 2 === 1 ? 1 : 0}
            bg={workshop.photoOnBlue ? backgroundColor : "white"}
            minH={isLargeScreen ? "660px" : "300px"}
            display="flex"
            alignItems="flex-end"
            justifyContent="center"
            overflow="hidden"
          >
            <Image
              src={workshop.photo}
              alt={workshop.photoAlt}
              loading="lazy"
              w="100%"
              h={workshop.photoOnBlue ? "auto" : "100%"}
              maxH={
                workshop.photoOnBlue
                  ? isLargeScreen
                    ? "660px"
                    : "400px"
                  : undefined
              }
              objectFit={workshop.photoOnBlue ? "contain" : "cover"}
            />
          </Box>
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            px={isLargeScreen ? { lg: "120px", md: "50px" } : "30px"}
            py={isLargeScreen ? "40px" : "50px"}
            bg="white"
            backgroundImage={`url(${pattern})`}
            backgroundPosition="center"
            backgroundSize="contain"
            backgroundRepeat="repeat"
          >
            <Image
              src={workshop.badge}
              alt={workshop.title}
              loading="lazy"
              w={isLargeScreen ? "240px" : "190px"}
              mb={4}
            />
            <Heading
              color={backgroundColor}
              fontSize={isLargeScreen ? "40px" : "xx-large"}
              mb={6}
            >
              {workshop.title}
            </Heading>
            <Text
              fontSize="large"
              lineHeight="1.9"
              textAlign="justify"
              color="black"
              maxW="500px"
            >
              {workshop.text}
            </Text>
          </Box>
        </Grid>
      ))}

      {/* Closing block: "אז למה אתם מחכים? הצטרפו למשפחה שלנו!" + contact form */}
      <ContactUsFooter />
    </Box>
  );
};

export default Workshops;
