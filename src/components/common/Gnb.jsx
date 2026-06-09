const menus = [
  {
    path: '/about',
    text: 'About',
  },
  {
    path: '/product',
    text: 'Product',
  },
  {
    path: '/user',
    text: 'User',
  },
  {
    path: '/info',
    text: 'Info',
  },
];

export default function Gnb() {
  return (
    <nav className="ml-[40px]">
      <ul className="flex">
        {menus.map((menu) => (
          <li key={menu.text} className="px-[20px]">
            <a
              className="text-[20px] dark:text-white text-gray-600 block leading-[100px]"
              href={menu.path}
            >
              {menu.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
