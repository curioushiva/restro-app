import { useEffect, useState } from "react"
import { ResMenuFtechurl } from '../../utils/ConstData'
import { useSelector } from "react-redux"

// X-Fallback-Restaurant-Name comes URI encoded
const decodeResName = (name) => {
    if (!name) return ""
    try {
        return decodeURIComponent(name)
    } catch {
        return name
    }
}

const useResMenu = (resId) => {
    const { ResNewLat, ResNewLng } = useSelector((store) => store.res);
    const [Loader, setLoader] = useState(true)
    const [ResMenu12, setResMenu12] = useState([])
    const [ResMenu3, setResMenu3] = useState([])
    const [ResMenu4, setResMenu4] = useState([])
    const [SampleMenu, setSampleMenu] = useState({ isSampleData: false, resName: "", resId: "" })
    const [MenuError, setMenuError] = useState(false)

    const fetchResMenu = async () => {
        if (ResNewLat && ResNewLng) {
            setLoader(true)
            setMenuError(false)
            setSampleMenu({ isSampleData: false, resName: "", resId: "" })
            try {
                const data = await fetch(
                    `${ResMenuFtechurl}?page-type=REGULAR_MENU&complete-menu=true&lat=${ResNewLat}&lng=${ResNewLng}&restaurantId=${resId}&submitAction=ENTER`
                );

                // 502 - server has no menu to serve at all
                if (!data.ok) {
                    setMenuError(true)
                    setLoader(false)
                    return
                }

                /* X-Cache : HIT | MISS | STALE -> real menu of this restaurant
                             FALLBACK          -> real menu , but of a different restaurant */
                if (data.headers.get("X-Cache") === "FALLBACK") {
                    setSampleMenu({
                        isSampleData: true,
                        resName: decodeResName(data.headers.get("X-Fallback-Restaurant-Name")),
                        resId: data.headers.get("X-Fallback-Restaurant-Id") || "",
                    })
                }

                const json = await data.json()
                // card positions differ between live and stored menus , so pick them by shape and keep the old index as a fallback
                const cards = json?.data?.cards

                const ResMenuCard12 = cards?.find((val) => val?.card?.card?.["@type"]?.endsWith("v2.Restaurant"))?.card?.card?.info
                    ?? cards?.[2]?.card?.card?.info
                setResMenu12(ResMenuCard12)

                const ResMenuCard3 = cards?.find((val) => val?.card?.card?.gridElements?.infoWithStyle?.offers)?.card?.card?.gridElements?.infoWithStyle?.offers
                    ?? cards?.[3]?.card?.card?.gridElements?.infoWithStyle?.offers
                setResMenu3(ResMenuCard3)

                const ResMenuCard4 = cards?.find((val) => val?.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR?.cards
                    ?? cards?.[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards
                setResMenu4(ResMenuCard4)

                setLoader(false)
            } catch (err) {
                setMenuError(true)
                setLoader(false)
            }
        }
    }

    useEffect(() => {
        fetchResMenu();
    }, [ResNewLat, ResNewLng, resId])
    return ([Loader, ResMenu12, ResMenu3, ResMenu4, SampleMenu, MenuError])
}

export default useResMenu;
