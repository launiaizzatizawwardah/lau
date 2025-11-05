import { Link } from 'react-scroll';

const Route = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-[#1B3C53]/90 shadow-sm z-50 backdrop-blur-md">
      <div className="max-w-screen-lg mx-auto px-4 py-3 flex flex-wrap justify-center space-x-4">
        {['Hero', 'Couple', 'Events', 'Story', 'RSVP', 'Gift'].map((item) => (
          <Link
            key={item}
            to={item}
            smooth={true}
            duration={500}
            className="text-[#F7F3EF] hover:text-[#D2C1B6] cursor-pointer font-semibold text-sm md:text-base transition-colors"
          >
            {item}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Route;
