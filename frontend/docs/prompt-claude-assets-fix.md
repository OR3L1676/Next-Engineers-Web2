# פרומפט לקלוד — ייעול assets באתר Next Engineers

העתק את כל הטקסט שמתחת לקו ושלח לקלוד בתוך ה־repo `Next-Engineers-Web2`.

---

אתה עובד ב־repo `Next-Engineers-Web2` (ענף `deployment`). המשימה: לייעל את ה־assets של האתר www.nextengineers.co.il כדי להוריד דרמטית את צריכת ה־bandwidth ב־Render. דף הבית שוקל כ־38MB בטעינה ראשונה, והשירות חורג ממכסת 5GB בחודש. היעד: דף בית של 2–4MB.

עבוד בצורה מסודרת: קודם סרוק ואמת את הממצאים למטה בקוד הנוכחי, אחר כך תקן לפי הסדר, ובסוף בנה (`npm run build` ב־`frontend/`), מדוד את גודל הפלט, ודווח מה השתנה. אל תדחוף ל־`deployment` בלי להראות לי סיכום שינויים קודם. שמור על המראה וההתנהגות של האתר כפי שהם — זה ייעול ביצועים, לא עיצוב מחדש.

## ממצאים מאומתים (מדידה מהאתר החי ומהקוד, דצמבר 2026)

מבנה: `frontend/` הוא React 18 + TypeScript + Vite 4 + Chakra. אין `render.yaml` ב־repo, אין שרת סטטי ל־frontend, ואין הגדרות cache בקוד. אין באתר `loading="lazy"`, אין `preload`/`poster` לווידאו, אין `srcset`. כל העמודים מיובאים סטטית ב־`frontend/src/App.tsx` (אין `React.lazy`).

1. **סרטון מלא 290.9MB בדף הבית** — `frontend/src/assets/couldbegood/HEB_short_final_1.mp4` (Git LFS), מיובא ב־`frontend/src/components/HeroVideo.tsx` עם `controls`, בלי `preload="none"` ובלי poster. הדפדפן עלול להתחיל buffering בלי לחיצה.
2. **סרטון hero של 21.6MB ב־autoplay** — `HEB_short_final_1_LOEREZ.mp4` (3:11 דקות), מיובא ב־`frontend/src/components/Hero2.tsx` עם `autoPlay loop muted` בלי poster, וגם ב־`frontend/src/pages/franchisees/FranchiseeOpeningVideo.tsx`.
3. **GIF של 13.3MB** — `frontend/src/assets/couldbegood/movingModelGianCircle.gif` (1080×1080, מוצג עד 700px), מיובא ב־`frontend/src/components/Hero3.tsx` כתמונה רגילה בלי lazy.
4. **לוגו ענק בכל עמוד** — `frontend/src/assets/logos/RGB לדיגיטל - לוגו פרוס בעברית-01.png`, ‏1.13MB, ‏9586×2558, מוצג 220×59 ב־`frontend/src/components/NavBar.tsx`. ה־favicon ב־`frontend/index.html` הוא PNG של 836KB.
5. **תמונות כבדות בעמודים פנימיים** — בעמוד Required: ‏8.65MB, ‏5.97MB ו־3.91MB. ב־KidsClub סדרת JPG של 2.2–3.7MB כל אחת. תמונת WebP של 1.16MB קיימת פעמיים (`about-us-src/` ו־`location-src/`) ונארזת פעמיים.
6. **Cache** — האתר החי מחזיר `Cache-Control: no-cache` לנכסים, אז כל מבקר מושך הכול מ־Render. שמות הקבצים ב־`dist/assets/` כוללים hash מ־Vite, אז cache ארוך בטוח. שים לב: אין חשבון Cloudflare לדומיין — ה־Cloudflare בכותרות הוא ה־CDN של Render. התיקון ב־Render בלבד.
7. **נכסים לא בשימוש** — כ־26 קבצים, כ־210MB, לא מיובאים בקוד, כולל `ENG_franchisee_opening_HD.mp4` של 168.8MB. לא פוגעים ב־bandwidth אבל מנפחים repo ו־LFS.
8. jQuery נטען מ־CDN ב־`index.html` וגם קיים ב־dependencies. פונטים ב־`assets/fonts/` לא מיובאים.

## מה לתקן, לפי סדר עדיפות

1. **הסרטון המלא**: ב־`HeroVideo.tsx` הוסף `preload="none"` ו־poster, והחלף את המקור בגרסת ה־LOEREZ במקום קובץ ה־290.9MB, כך שהקובץ הענק לא ייארז ב־build בכלל. אם יש דרך נקייה להשאיר אפשרות להטמעת YouTube בעתיד (למשל קבוע אחד בראש הקומפוננטה), עשה זאת, אבל אל תמציא קישור.
2. **סרטון ה־hero**: צור גרסה קצרה וקלה מהקובץ הקיים עם ffmpeg — לולאה של כ־10–15 שניות מהפתיחה, 720p, בלי אודיו, יעד 1–2MB (WebM וגם MP4 כגיבוי אם צריך). השתמש בה ב־`Hero2.tsx` עם poster. בעמוד ה־franchisees השאר נגן עם `preload="none"` ו־poster במקום autoplay של הקובץ המלא.
3. **ה־GIF**: המר לווידאו מושתק בלולאה, למשל:
   `ffmpeg -i movingModelGianCircle.gif -vf scale=800:-2 -c:v libvpx-vp9 -b:v 0 -crf 35 -an movingModel.webm`
   יעד מתחת ל־1MB. ב־`Hero3.tsx` נגן אותו כ־`<video autoplay loop muted playsInline>` עם טעינה עצלה (למשל IntersectionObserver או `preload="none"` עד שהוא נכנס למסך), ושמור על אותם ממדי תצוגה.
4. **לוגו ו־favicon**: צור גרסת WebP של הלוגו ברוחב 440px (יעד מתחת ל־20KB) והשתמש בה ב־`NavBar.tsx`. צור favicon קטן ייעודי (למשל 64×64 או 180×180 PNG) ועדכן את `index.html`.
5. **תמונות פנימיות**: דחוס מחדש את התמונות הכבדות ב־Required וב־KidsClub ל־WebP ברוחב התצוגה בפועל (יעד: מאות KB לתמונה, לא MB). מחק את כפילות ה־WebP של 1.16MB והשאר עותק אחד. הוסף `loading="lazy"` לכל תמונה מתחת לקפל.
6. **Cache ב־Render**: הוסף `render.yaml` עם כותרת `Cache-Control: public, max-age=31536000, immutable` לנתיב `/assets/*` בלבד (ה־HTML נשאר `no-cache`), בצורה שמתאימה ל־Static Site ב־Render. אם מהקוד עולה שהאתר מוגש אחרת, עצור ודווח לי לפני שאתה מוסיף את הקובץ — אני אבדוק בדשבורד אם השירות הוא Static Site או Web Service.
7. **ניקיון**: הסר jQuery כפול אם הוא לא בשימוש בפועל (בדוק קודם). הוסף `React.lazy` לעמודים פנימיים אם זה לא שובר ניווט. לגבי מחיקת הנכסים הלא־בשימוש (210MB כולל הסרטון האנגלי): אל תמחק עדיין — הכן רשימה מדויקת שלהם עם גדלים ואני אחליט.

## אימות ודיווח

- הרץ `npm run build` ב־`frontend/` וודא שהבנייה עוברת בלי שגיאות TypeScript.
- מדוד ודווח: גודל `dist/` הכולל לפני ואחרי, ורשימת הקבצים הגדולים ביותר בפלט אחרי התיקון.
- ודא שאף קובץ מעל 5MB לא נארז ב־`dist/` אחרי התיקון, ואם נשאר כזה — הסבר למה.
- בדוק שהאתר נראה ומתנהג כמו קודם: hero מתנגן, ה־GIF־לשעבר זז, הסרטון המלא מתנגן בלחיצה, לוגו חד.
- סכם בעברית: מה שונה בכל קובץ, מה נמדד, ומה נשאר פתוח (כולל רשימת הנכסים הלא־בשימוש והשאלה על סוג השירות ב־Render).
- אל תדחוף ל־`deployment` ואל תעשה deploy בלי אישור שלי על הסיכום.
