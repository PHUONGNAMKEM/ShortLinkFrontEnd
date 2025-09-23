import { AuthContext } from "@components/context/auth.context";
import ElectricBorder from "@components/ElectricBorder/ElectricBorder";
import ShinyText from "@components/ShinyText/ShinyText";
import { Button, notification } from "antd";
import { Copy } from "lucide-react";
import { useContext, useState } from "react";
import { createShortUrl } from "src/services/api.me.service";



const ShortLink = () => {

    const [fullUrl, setFullUrl] = useState("");
    const { user } = useContext(AuthContext);
    const [shortUrl, setShortUrl] = useState("");
    const [shortCode, setShortCode] = useState("");
    const [copied, setCopied] = useState(false);

    const handleCreateShortUrl = async () => {

        console.log("fullUrl=", fullUrl, "user.id=", user?.id);
        if (!fullUrl || !user?.id) {
            notification.error({
                message: "Missing fields",
                description: "Please fill in your Url required.",
            });
            return;
        }

        try {
            const res = await createShortUrl(
                fullUrl,
                user.id,
            );

            if (res.data) {
                // window.open(res.data.shortUrl, '_blank');
                console.log(">>> check res.data: ", res.data);
                console.log(">>> check res.data.shortUrl: ", res.data.shortUrl);
                setShortUrl(res.data.shortUrl);
                setShortCode(res.data.shortCode);
            }
            else {
                // throw new Error(res.message || "Unexpected response");
            }

        } catch (error: any) {
            console.log(">>> check error: ", error);
            // console.log(error.response?.data?.message);

            notification.error({
                message: "Create Goal Failed",
                description: error?.response?.data?.message || error.message || "Unknown error",
            });
        }
    }

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);

            // reset lại sau 2 giây
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error("Failed to copy: ", err);
        }
    };

    return (
        <>
            <div className='flex input-short-link'>
                <div className="input-wrapper bg-[#eee] border-0 p-4 text-base w-full rounded-2xl text-red-300 shadow-[0_0.4rem_#dfd9d9] cursor-pointer">
                    <input type="text" placeholder="Type here..." name="text" className="w-full input focus:outline-red-300" value={fullUrl} onChange={(e) => setFullUrl(e.target.value)} />
                </div>

                <button type="button" className="shorten-btn" onClick={() => handleCreateShortUrl()}>Shorten it!</button>
            </div>

            {shortUrl ? (
                <div className="flex items-center justify-between mt-10">
                    <p className='inline-block text-[var(--text-color)] pr-2 text-3xl'>Short Url:</p>
                    <ElectricBorder
                        color="#7df9ff"
                        speed={1}
                        chaos={0.5}
                        thickness={2}
                        style={{ borderRadius: 16 }}
                    >
                        <ShinyText
                            text={<a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>}
                            disabled={false}
                            speed={3}
                            className='p-10 text-3xl custom-class'
                        >
                        </ShinyText>
                    </ElectricBorder>
                    <Button className='text-[var(--text-color)]' onClick={() => handleCopy()}>{"Copy it!"}</Button>
                </div>
            ) : "none"}
        </>
    )
}

export default ShortLink;