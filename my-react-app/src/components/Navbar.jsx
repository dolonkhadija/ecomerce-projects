import TopHeader from './TopHeader';
import MainMenu from './MainMenu';

const Navbar = () => {
  return (
    <header className="w-full shadow-sm">
      <TopHeader />
      <MainMenu />
    </header>
  );
};

export default Navbar;
