import htmlContent from '../RegistrationNo_WebPage/index.html?raw';
import cssContent from '../RegistrationNo_WebPage/style.css?raw';

const combinedDoc = htmlContent.replace(
  '<link rel="stylesheet" href="style.css">',
  `<style>${cssContent}</style>`,
);

export default function App() {
  return (
    <iframe
      title="CodeQuest | Sample Event Page"
      srcDoc={combinedDoc}
      className="w-screen h-screen border-0 block"
    />
  );
}
