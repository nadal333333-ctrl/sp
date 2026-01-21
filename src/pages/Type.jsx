import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase";
import Spinner from "../component/Spinner";
import ListingItem from "../component/ListingItem";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Type() {
  const [listings, setListings] = useState(null);
  const [loading, setLoading] = useState(true);

  const params = useParams();

  useEffect(() => {
    async function fetchListings() {
      try {
        const listingRef = collection(db, "listings");

        let q;

        // 🔥 If URL param == "not-working", filter by type instead of category
        if (params.categoryName === "not-working") {
          q = query(
            listingRef,
            where("type", "==", "not-working")
          );
        } else {
          q = query(
            listingRef,
            where("type", "==", "working"),
            where("category", "==", params.categoryName)
          );
        }

        const querySnap = await getDocs(q);

        const fetchedListings = [];
        querySnap.forEach((doc) => {
          fetchedListings.push({
            id: doc.id,
            data: doc.data(),
          });
        });

        setListings(fetchedListings);
      } catch (error) {
        console.log(error);
        toast.error("Could not fetch listings");
      } finally {
        setLoading(false);
      }
    }

    fetchListings();
  }, [params.categoryName]);

  return (
    <div className="max-w-6xl mx-auto px-3 "> 
   <div className="relative flex items-center justify-center py-3">
  {/* Left Arrow */}
  <Link to="/home" className="absolute left-0 ml-3">
    <i className="fa-solid fa-arrow-left text-black text-xl"></i>
  </Link>

  {/* Center Title */}
  <h1 className="text-xl font-bold uppercase">
    {params.categoryName}
  </h1>
</div>

      {loading ? (
        <Spinner />
      ) : listings && listings.length > 0 ? (
        <main>
          <div className="max-w-6xl mx-auto pt-2 space-y-6">
            <div className="mb-4 m-2 ml-3 mr-3">
              <ul className="grid grid-cols-2 gap-y-3 gap-x-2">
                {listings.map((listing) => (
                  <ListingItem
                    key={listing.id}
                    id={listing.id}
                    listing={listing.data}
                  />
                ))}
              </ul>
            </div>
          </div>
        </main>
      ) : (
        <p className="text-center text-lg mt-6">nothing matched</p>
      )}
    </div>
  );
}
