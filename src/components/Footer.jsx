function Footer() {
  return (
    <footer className="footer footer-with-map">
      <div className="footer-inner">
        <div className="footer-info-col">
          <strong>Letters Social Mini 5.0</strong>
          <span>📍 Cao Đẳng Công Nghệ Thông Tin TP.HCM (ITC)</span>
          <p className="footer-copy">© 2026 | Letters Social Mini · React Router SPA</p>
        </div>

        <div className="footer-mini-map-corner">
          <iframe
            title="Bản đồ Cao Đẳng Công Nghệ Thông Tin TP.HCM"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15677.89095647104!2d106.62584144469763!3d10.775058856196381!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752ea144839ef1%3A0x798819bdcd0522b0!2zQ2FvIMSQ4bqzbmcgQ8O0bmcgTmdo4buHIFRow7RuZyBUaW4gVFAuSENN!5e0!3m2!1svi!2s!4v1798507414569!5m2!1svi!2s"
            width="250"
            height="140"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
