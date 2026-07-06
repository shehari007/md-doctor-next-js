import type { AppLocale } from "@/i18n/routing";
import { STARTER_DOC } from "./utils";

const tr = `# MD Doctor'a hoş geldiniz 👋

**MD Doctor** elle yapılmış bir Markdown çalışma alanıdır. Sağda gördüğünüz
her şey siz yazdıkça canlı güncellenir. Deneyin, sonra bunu silip kendi
belgenizi yazmaya başlayın.

> İpucu: hızlı ekleme menüsü için boş bir satırda **/** tuşuna basın veya
> kayan biçimlendirme çubuğu için **metin seçin**.

## ✍️ Zengin biçimlendirme

**kalın**, *italik*, ~~üstü çizili~~, \`satır içi kod\` ve
[bağlantılar](https://github.com) yazabilirsiniz.

### Listeler ve görevler

- Tamamen çevrimdışı & gizli
- Tek tıkla içe & dışa aktarma
- 4 dilde çalışır

- [x] Özel düzenleyici, üçüncü taraf motor yok
- [x] Canlı önizleme
- [ ] İlk belgeniz

## 📊 Tablolar

| Özellik          | Markdown | HTML | PDF |
| :--------------- | :------: | :--: | :-: |
| Dışa aktarma     |    ✅    |  ✅  | ✅  |
| İçe aktarma      |    ✅    |  ✅  | ✕   |
| Çevrimdışı kayıt |    ✅    |  ✕   | ✕   |

## 💻 Vurgulanan kod

\`\`\`ts
function greet(name: string): string {
  return \`Merhaba, \${name}!\`;
}
\`\`\`

## 🧮 Matematik (KaTeX)

Satır içi $E = mc^2$ çalışır, görüntü denklemleri de:

$$
\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)
$$

## 📈 Diyagramlar (Mermaid)

\`\`\`mermaid
flowchart LR
  A[Yaz] --> B{Önizle}
  B -->|iyi| C[Aktar]
  B -->|düzelt| A
\`\`\`

---

❤️ ile yapıldı. Şimdi her şeyi silip harika bir şeyler yazın.
`;

const ar = `# مرحباً بك في MD Doctor 👋

**MD Doctor** مساحة عمل Markdown مصنوعة يدوياً. كل ما تراه على اليسار يتحدّث
مباشرةً أثناء كتابتك. جرّبه، ثم امسح هذا وابدأ مستندك الخاص.

> نصيحة: اضغط **/** في سطر فارغ لقائمة الإدراج السريعة، أو **حدّد نصاً**
> لإظهار شريط التنسيق العائم.

## ✍️ تنسيق غني

يمكنك كتابة **نص غامق** و*مائل* و~~يتوسطه خط~~ و\`كود مضمّن\`
و[روابط](https://github.com).

### القوائم والمهام

- يعمل دون اتصال وبخصوصية تامة
- استيراد وتصدير بنقرة واحدة
- يعمل بأربع لغات

- [x] محرر مخصص بلا محرك خارجي
- [x] معاينة حية
- [ ] مستندك الأول

## 📊 الجداول

| الميزة          | Markdown | HTML | PDF |
| :-------------- | :------: | :--: | :-: |
| التصدير         |    ✅    |  ✅  | ✅  |
| الاستيراد       |    ✅    |  ✅  | ✕   |
| الحفظ دون اتصال |    ✅    |  ✕   | ✕   |

## 💻 كود مع تلوين

\`\`\`ts
function greet(name: string): string {
  return \`مرحباً، \${name}!\`;
}
\`\`\`

## 🧮 الرياضيات (KaTeX)

الرياضيات المضمّنة مثل $E = mc^2$ تعمل، وكذلك معادلات العرض:

$$
\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)
$$

## 📈 المخططات (Mermaid)

\`\`\`mermaid
flowchart LR
  A[Write] --> B{Preview}
  B -->|good| C[Export]
  B -->|fix| A
\`\`\`

---

صُنع بـ ❤️. الآن احذف كل شيء واكتب شيئاً رائعاً.
`;

const ur = `# MD Doctor میں خوش آمدید 👋

**MD Doctor** ہاتھ سے بنایا گیا ایک Markdown ورک اسپیس ہے۔ بائیں جانب آپ جو
دیکھتے ہیں وہ آپ کے لکھتے ہی فوراً اپ ڈیٹ ہوتا ہے۔ آزمائیں، پھر اسے مٹا کر
اپنی دستاویز لکھنا شروع کریں۔

> مشورہ: فوری اندراج مینو کے لیے خالی سطر پر **/** دبائیں، یا تیرتی فارمیٹنگ
> بار کے لیے **متن منتخب کریں**۔

## ✍️ بھرپور فارمیٹنگ

آپ **موٹا**، *ترچھا*، ~~خط زدہ~~، \`ان لائن کوڈ\` اور
[لنکس](https://github.com) لکھ سکتے ہیں۔

### فہرستیں اور کام

- مکمل آف لائن اور نجی
- ایک کلک میں درآمد و برآمد
- چار زبانوں میں کام کرتا ہے

- [x] مخصوص ایڈیٹر، کوئی تیسرے فریق کا انجن نہیں
- [x] لائیو پیش نظارہ
- [ ] آپ کی پہلی دستاویز

## 📊 جدول

| خصوصیت         | Markdown | HTML | PDF |
| :------------- | :------: | :--: | :-: |
| برآمد          |    ✅    |  ✅  | ✅  |
| درآمد          |    ✅    |  ✅  | ✕   |
| آف لائن محفوظ  |    ✅    |  ✕   | ✕   |

## 💻 ہائی لائٹنگ کے ساتھ کوڈ

\`\`\`ts
function greet(name: string): string {
  return \`سلام، \${name}!\`;
}
\`\`\`

## 🧮 ریاضی (KaTeX)

ان لائن ریاضی جیسے $E = mc^2$ کام کرتی ہے، اور ڈسپلے مساوات بھی:

$$
\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)
$$

## 📈 خاکے (Mermaid)

\`\`\`mermaid
flowchart LR
  A[Write] --> B{Preview}
  B -->|good| C[Export]
  B -->|fix| A
\`\`\`

---

❤️ کے ساتھ بنایا گیا۔ اب سب کچھ مٹائیں اور کچھ شاندار لکھیں۔
`;

export const STARTERS: Record<AppLocale, string> = {
  en: STARTER_DOC,
  tr,
  ar,
  ur,
};

export function getStarterDoc(locale: string): string {
  return STARTERS[locale as AppLocale] ?? STARTER_DOC;
}
