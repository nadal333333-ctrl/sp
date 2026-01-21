import  {useState , useEffect} from 'react';
import Header from '../component/Header';
import BottomNav from '../component/BottomNav';
import Slider from '../component/Slider';
import Reward from '../component/Reward';
import ListingItem from '../component/ListingItem';
import { Link } from 'react-router';
import { db } from "../firebase";
import {
  collection,
  getDocs,
  limit,
  query,
  where,
} from "firebase/firestore";
import { getAuth } from "firebase/auth";






function Home() {
const auth = getAuth();
const allowedEmails = [
  "s3965641@gmail.com",
  "passsamsung2025@gmail.com",
  "unethical365@gmail.com"
];

const [notWorking, setNotWorking] = useState(null);

useEffect(() => {
  async function fetchListings() {
    try {
      const user = auth.currentUser;

     
      const canSeeNotWorking = user && allowedEmails.includes(user.email);

      if (!canSeeNotWorking) {
        setNotWorking(null);
        return;
      }

      const listingsRef = collection(db, "listings");

      // Query only if allowed
      const q = query(
        listingsRef,
        where("type", "==", "not-working"),
        limit(4)
      );

      const querySnap = await getDocs(q);

      const listings = [];
      querySnap.forEach((doc) => {
        listings.push({ id: doc.id, data: doc.data() });
      });

      setNotWorking(listings);
    } catch (error) {
      console.log(error);
    }
  }

  fetchListings();
}, []);




    const [phone, setPhone] = useState(null);
  useEffect(() => {
    async function fetchListings() {
      try {
        // get reference
        const listingsRef = collection(db, "listings");
        // create the query
        const q = query(
          listingsRef,
          where("type", "==", "working"),
          where("category", "==", "smartphone"),
          limit(4)
        );
        // execute the query
        const querySnap = await getDocs(q);
        const listings = [];
        querySnap.forEach((doc) => {
          return listings.push({
            id: doc.id,
            data: doc.data(),
          });
        });
        setPhone(listings);
      } catch (error) {
        console.log(error);
      }
    }
    fetchListings();
  }, []);

const [spare, setSpare] = useState(null);
  useEffect(() => {
    async function fetchListings() {
      try {
        // get reference
        const listingsRef = collection(db, "listings");
        // create the query
        const q = query(
          listingsRef,
          where("type", "==", "working"),
          where("category", "==", "spare-parts"),
          limit(4)
        );
        // execute the query
        const querySnap = await getDocs(q);
        const listings = [];
        querySnap.forEach((doc) => {
          return listings.push({
            id: doc.id,
            data: doc.data(),
          });
        });
        setSpare(listings);
      } catch (error) {
        console.log(error);
      }
    }
    fetchListings();
  }, []);

const [bt, setBt] = useState(null);
  useEffect(() => {
    async function fetchListings() {
      try {
        // get reference
        const listingsRef = collection(db, "listings");
        // create the query
        const q = query(
          listingsRef,
          where("type", "==", "working"),
          where("category", "==", "bluetooth-speaker"),
          limit(4)
        );
        // execute the query
        const querySnap = await getDocs(q);
        const listings = [];
        querySnap.forEach((doc) => {
          return listings.push({
            id: doc.id,
            data: doc.data(),
          });
        });
        setBt(listings);
      } catch (error) {
        console.log(error);
      }
    }
    fetchListings();
  }, []);

const [others, setOthers] = useState(null);
  useEffect(() => {
    async function fetchListings() {
      try {
        // get reference
        const listingsRef = collection(db, "listings");
        // create the query
        const q = query(
          listingsRef,
          where("type", "==", "working"),
          where("category", "==", "others"),
          limit(4)
        );
        // execute the query
        const querySnap = await getDocs(q);
        const listings = [];
        querySnap.forEach((doc) => {
          return listings.push({
            id: doc.id,
            data: doc.data(),
          });
        });
        setOthers(listings);
      } catch (error) {
        console.log(error);
      }
    }
    fetchListings();
  }, []);

  

  return (
    <>
   <Header />
   <Slider />
<div className='max-w-6xl mx-auto pt-2 space-y-6'>
{notWorking && notWorking.length>0&&(
  <div className=' mb-4 m-2 ml-3 mr-3'>
  <div className="flex justify-between items-center w-full mt-4 mb-2">
  <h2 className="text-xl font-semibold">Not Working </h2>
  <Link to="/category/not-working">
    <i className="fa-solid fa-angle-right text-xl text-gray-500 font-extrabold hover:text-black"></i>
  </Link>
</div>

   <ul className="grid grid-cols-2 gap-y-3 gap-x-2 ">
   
                {notWorking.map((listing) => (
                  <ListingItem
                    key={listing.id}
                    id={listing.id}
                    listing={listing.data}
                  />
                ))}
              </ul>

  </div>

)}
   </div>

   <div className='max-w-6xl mx-auto pt-2 space-y-6'>
{phone && phone.length>0&&(
  <div className=' mb-4 m-2 ml-3 mr-3'>
  <div className="flex justify-between items-center w-full mt-4 mb-2">
  <h2 className="text-xl font-semibold">Working Phones</h2>
  <Link to="/category/smartphone">
    <i className="fa-solid fa-angle-right text-xl text-gray-500 font-extrabold hover:text-black"></i>
  </Link>
</div>

   <ul className="grid grid-cols-2 gap-y-3 gap-x-2 ">
   
                {phone.map((listing) => (
                  <ListingItem
                    key={listing.id}
                    id={listing.id}
                    listing={listing.data}
                  />
                ))}
              </ul>

  </div>

)}
   </div>
   <Reward />
<div className='max-w-6xl mx-auto pt-2 space-y-6'>
{spare && spare.length>0&&(
  <div className=' mb-4 m-2 ml-3 mr-3'>
  <div className="flex justify-between items-center w-full mt-4 mb-2">
  <h2 className="text-xl font-semibold">Spare Parts</h2>
  <Link to="/category/spare-parts">
    <i className="fa-solid fa-angle-right text-xl text-gray-500 font-extrabold hover:text-black"></i>
  </Link>
</div>

   <ul className="grid grid-cols-2 gap-y-3 gap-x-2 ">
   
                {spare.map((listing) => (
                  <ListingItem
                    key={listing.id}
                    id={listing.id}
                    listing={listing.data}
                  />
                ))}
              </ul>

  </div>

)}

<div className='max-w-6xl mx-auto pt-2 space-y-6'>
{bt && bt.length>0&&(
  <div className=' mb-4 m-2 ml-3 mr-3'>
  <div className="flex justify-between items-center w-full mt-4 mb-2">
  <h2 className="text-xl font-semibold">Working BT Speakers</h2>
  <Link to="/category/bluetooth-speaker">
    <i className="fa-solid fa-angle-right text-xl text-gray-500 font-extrabold hover:text-black"></i>
  </Link>
</div>

   <ul className="grid grid-cols-2 gap-y-3 gap-x-2 ">
   
                {bt.map((listing) => (
                  <ListingItem
                    key={listing.id}
                    id={listing.id}
                    listing={listing.data}
                  />
                ))}
              </ul>

  </div>

)}
   </div>

<div className='max-w-6xl mx-auto pt-2 space-y-6'>
{others && others.length>0&&(
  <div className=' mb-4 m-2 ml-3 mr-3'>
  <div className="flex justify-between items-center w-full mt-4 mb-2">
  <h2 className="text-xl font-semibold">More Working Products</h2>
  <Link to="/category/others">
    <i className="fa-solid fa-angle-right text-xl text-gray-500 font-extrabold hover:text-black"></i>
  </Link>
</div>

   <ul className="grid grid-cols-2 gap-y-3 gap-x-2 ">
   
                {others.map((listing) => (
                  <ListingItem
                    key={listing.id}
                    id={listing.id}
                    listing={listing.data}
                  />
                ))}
              </ul>

  </div>

)}
   </div>

   </div>

    <div className=''
      style={{
        width:"100vw",
        marginTop:"28px",
        marginBottom:"28px",
        minHeight: "50vh",
        padding: "40px 20px",
        boxSizing: "border-box",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
      }}
    >
         {/* Divider */}
      <div
        style={{
          height: 1,
          background: "rgba(0,0,0,0.06)",
          marginTop: 28,
          marginBottom: 16,
        }}
      ></div>

      {/* Small brand text */}
      <div style={{ color: "#9fb4aa", fontSize: 14, fontWeight: 600, marginBottom: 10 }}>
        Beco • Eco Living • Earth First
      </div>

      {/* Big Slogan */}
      <h1
        style={{
          margin: 0,
          lineHeight: 0.9,
          fontSize: "clamp(40px, 9vw, 86px)",
          fontWeight: 800,
          color: "#b5c5be",
          letterSpacing: "-0.02em",
        }}
      >
        Be Eco,<br />
        Be<br />
        Friendly
      </h1>



   

      {/* Sub text */}
      <p
        style={{
          marginTop: 8,
          fontSize: 18,
          lineHeight: 1.3,
          fontWeight: 700,
          color: "#0f172a",
          maxWidth: 380,
        }}
      >
        Small steps create a greener tomorrow.
      </p>

      <p style={{ marginTop: 8, color: "#60796f", fontSize: 14, maxWidth: 360 }}>
        Reduce e-waste, recycle responsibly and choose products that protect our planet.
      </p>
    </div>

   <BottomNav />
   </>
  )
}

export default Home
