const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Anthony Deric. All rights reserved.</p>
        <p className="font-mono text-xs">Built with precision & purpose.</p>
      </div>
    </footer>
  );
};

export default Footer;
