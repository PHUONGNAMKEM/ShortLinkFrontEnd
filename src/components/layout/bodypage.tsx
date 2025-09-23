import {
    AimOutlined,
    FileDoneOutlined,
    LeftOutlined,
    PieChartOutlined,
    RightOutlined,
    RocketOutlined,
    SettingOutlined,
    UserOutlined,
} from '@ant-design/icons';
import { Breadcrumb, Button, Layout, Menu, notification, theme } from 'antd';
import { MenuProps } from 'rc-menu';
import { useContext, useEffect, useState } from 'react';
import { Link, Outlet, useParams } from 'react-router-dom';
import './layoutStyle/bodyPageStyle.scss'
import { createShortUrl, getGoalByIdAPI, redirectToOriginalUrl } from '../../services/api.me.service';
import { ArrowRight } from 'lucide-react';
import ThemeToggle from '../theme/ThemeToggle';
import { useTheme } from '@components/context/ThemeContext';
import { AuthContext } from '@components/context/auth.context';
import dayjs from 'dayjs';
import ShinyText from '@components/ShinyText/ShinyText';

type MenuItem = Required<MenuProps>['items'][number];

const BodyPage = () => {
    const { theme: appTheme } = useTheme();

    const { Header, Content, Sider } = Layout;
    function getItem(
        label: React.ReactNode,
        key: React.Key,
        icon?: React.ReactNode,
        children?: MenuItem[]
    ): MenuItem {
        return {
            key,
            icon,
            children,
            label,
        } as MenuItem;
    }
    const [collapsed, setCollapsed] = useState(false);

    const items: MenuItem[] = [
        getItem(<Link to={"/shortlink"}>ShortLink</Link>, 'shortlink', <AimOutlined />),
        getItem(<Link to={"/goal"}>Goal</Link>, 'goal', <AimOutlined />),
        getItem(<Link to={"/tasks"}>Tasks</Link>, 'tasks', <FileDoneOutlined />),
        getItem('User', 'user', <UserOutlined />, [
            getItem('Tom', 'u1'),
            getItem('Bill', 'u2'),
            getItem('Alex', 'u3'),
        ]),
        getItem('Performance', 'performance', <RocketOutlined />, [
            getItem('Team 1', 'p1'),
            getItem('Team 2', 'p2')
        ]),
        getItem('Settings', 'settings', <SettingOutlined />),
        getItem(<Link to={"/analytics"}>Analytics</Link>, 'analytics', <PieChartOutlined />),
    ];

    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    const [breadcrumbTitle, setBreadcrumbTitle] = useState<{ title: string }[]>([{ title: 'Goal' }]);
    const breadcrumbMap: Record<string, string[]> = {
        shortlink: ['ShortLink'],
        goal: ['Goal'],
        tasks: ['Tasks'],
        user: ['User'],
        u1: ['User', 'Tom'],
        u2: ['User', 'Bill'],
        u3: ['User', 'Alex'],
        performance: ['Performance'],
        p1: ['Performance', 'Team 1'],
        p2: ['Performance', 'Team 2'],
        settings: ['Settings'],
        analytics: ['Analytics'],
    };

    // const path = location.pathname;

    // Change color theme
    const switchTheme = (theme: 'primary' | 'secondary' | 'third') => {
        document.documentElement.style.setProperty(
            '--theme-current',
            getComputedStyle(document.documentElement).getPropertyValue(`--theme-${theme}`)
        );
    };

    const { idGoal } = useParams();
    let [titleGoal, setTitleGoal] = useState("");
    const getGoalById = async () => {
        try {
            const res = await getGoalByIdAPI(idGoal);
            if (res.data) {
                setTitleGoal(res.data.title)
            }
        } catch (error) {
        }
    }

    useEffect(() => {
        // getGoalById();
    }, [idGoal]);

    const [fullUrl, setFullUrl] = useState("");
    const { user } = useContext(AuthContext);
    const [shortUrl, setShortUrl] = useState("");
    const [shortCode, setShortCode] = useState("");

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

    const handleRedirectToOriginalUrl = async () => {
        await redirectToOriginalUrl(
            shortCode
        );
    }

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Sider collapsible collapsed={collapsed} onCollapse={value => setCollapsed(value)}
                style={{
                    background: "var(--background-sider)",
                    borderRight: "1px solid #ccc"
                }}
                trigger={
                    <div
                        style={{
                            // backgroundColor: 'var(--theme-current)',
                            backgroundColor: 'var(--button-toggle-sider)',
                            color: 'rgb(169, 168, 168)',
                            height: 48,
                            lineHeight: '48px',
                            textAlign: 'center',
                            cursor: 'pointer',
                        }}
                    >
                        {collapsed ? <LeftOutlined /> : <RightOutlined />}
                    </div>
                }
            >
                <div className="demo-logo-vertical" />
                {/* có thể gán theme được cho menu -> light/dark */}
                <Menu
                    defaultSelectedKeys={['goal']}
                    theme={appTheme}
                    mode="inline"
                    items={items}
                    onClick={(info: { key: string }) => {
                        // console.log("check info: ", info)
                        const path = breadcrumbMap[info.key];
                        if (path) {
                            // console.log(">>> check path: ", path);
                            setBreadcrumbTitle(path.map(p => ({ title: p })))
                            // console.log(">>> check breadcrumbtitle: ", breadcrumbTitle);
                        }
                    }}
                />
            </Sider>
            <Layout style={{ background: "var(--theme-current)" }}>
                {/* <Header
                    // className='border-b border-b-[var(--border-default)]'
                    style={{
                        padding: 0,
                        // background: colorBgContainer
                        backgroundColor: 'var(--background-header-layout)'
                    }}
                >
                </Header> */}
                <Content style={{ backgroundColor: "var(--background-content)" }}>
                    <div className='content-header' style={{ width: "100%", alignItems: "center", justifyContent: "space-between", padding: "0 2px", backgroundColor: "var(--background-content)", }}>
                        <div className='flex items-center justify-between mx-4 my-0 h-[100px]'>
                            <div className='flex items-center text-[var(--text-color)]'>
                                {/* <Breadcrumb style={{ margin: '16px 0' }} items={breadcrumbTitle} className='!text-[var(--text-color)]' /> */}
                                {/* <ArrowRight size={20} className='ml-2' /> */}
                            </div>
                            <div className="themeColor ">
                                <button onClick={() => switchTheme('secondary')} className="changeThemeColor secondary-theme"></button>
                                <button onClick={() => switchTheme('primary')} className="changeThemeColor primary-theme"></button>
                                <button onClick={() => switchTheme('third')} className="changeThemeColor third-theme"></button>
                                <ThemeToggle />
                            </div>
                        </div>
                        <p>{titleGoal}</p>

                    </div>
                    {/* <div>
                        <h2 style={{ margin: "16px 0px" }}>Title of Goal</h2>
                    </div> */}
                    <div
                        style={{
                            margin: "0 16px",
                            padding: 24,
                            minHeight: 360,
                            // background: "rgb(247 247 247)",
                            // backgroundImage: `url('https://c4.wallpaperflare.com/wallpaper/73/811/589/mac-os-x-5k-lake-river-wallpaper-preview.jpg')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            backgroundBlendMode: 'lighten',
                            // backgroundColor: 'rgba(255, 255, 255, 0.161)',
                            borderRadius: borderRadiusLG,
                            // border: "1px solid #ccc",
                            position: "relative"
                            // boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"
                        }}
                    >
                        <Outlet />

                        {/* <div className='flex input-short-link'>
                            <div className="input-wrapper bg-[#eee] border-0 p-4 text-base w-full rounded-2xl text-red-300 shadow-[0_0.4rem_#dfd9d9] cursor-pointer">
                                <input type="text" placeholder="Type here..." name="text" className="w-full input focus:outline-red-300" value={fullUrl} onChange={(e) => setFullUrl(e.target.value)} />
                            </div>

                            <button type="button" className="shorten-btn" onClick={() => handleCreateShortUrl()}>Shorten it!</button>
                        </div>

                        {shortUrl ? (
                            <div>
                                <p className='inline-block text-[var(--text-color)] pr-2 text-3xl'>Short Url:</p>
                                <ShinyText
                                    text={<a href={shortUrl} target="_blank" rel="noopener noreferrer">{shortUrl}</a>}
                                    disabled={false}
                                    speed={3}
                                    className='text-3xl custom-class'
                                >
                                </ShinyText>
                                <Button className='text-[var(--text-color)]' onClick={() => navigator.clipboard.writeText(shortUrl)}>Copy it</Button>
                            </div>
                        ) : "none"} */}
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
}

export default BodyPage;