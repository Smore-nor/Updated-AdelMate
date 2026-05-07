
import Link from 'next/link'

const Cancel = () => {
  return (
    <div className="flex flex-col items-center text-black justify-between p-24 text-2xl sm:text-lg md:text-4xl">

      Cancelled Order, But Come Back Soon. Thank You!
      <Link href="/">
    <button className="w-36 h-12 text-center mt-24 hover:bg-blue-300 shadow-black text-xl rounded-md shadow-lg px-4 bg-violet-300">Home</button>
  </Link>

    </div>
  );
};

export default Cancel;
