import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-16 border-t">
      <Container>
        <div className="py-8 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Gem Auction Platform. All rights
          reserved.
        </div>
      </Container>
    </footer>
  );
}
