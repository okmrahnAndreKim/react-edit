import Footer from '@/components/common/Footer';
import Header from '@/components/common/Header';
import MainNews from '@/components/common/home/MainNews';
import MainSlider from '@/components/common/home/MainSlider';

export default function App() {
  return (
    <div>
      <Header />
      <main>
        <MainSlider />
        <MainNews />
      </main>
      <Footer />
    </div>
  );
}
