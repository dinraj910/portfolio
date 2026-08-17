export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer>
      <div className="container">
        <div className="footer-wrapper">
          <div className="footer-brand">
            DINRAJ K DINESH
          </div>
          <div className="footer-copy">
            &copy; {currentYear} All Rights Reserved. Engineered by Dinraj K Dinesh.
          </div>
        </div>
      </div>
    </footer>
  );
}
