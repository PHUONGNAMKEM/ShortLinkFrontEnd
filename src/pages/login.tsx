import { ArrowRightOutlined } from "@ant-design/icons";
import { Button, Col, ConfigProvider, Divider, Form, Input, message, notification, Row } from "antd";
import { FormProps, Link, useNavigate } from "react-router-dom";
import { loginAPI } from "../services/api.me.service";
import { useContext, useState } from "react";
import { AuthContext } from "../components/context/auth.context";
import { IRegisterFormValues } from "../interface/IRegisterFormValues";
import { GoogleLogin } from "@react-oauth/google";
import "../styles/login.scss";
import ClickSpark from "@components/ClickSpark/ClickSpark";
import NebulaInput from "@components/NebulaInput/NebulaInput";
import ShinyText from "@components/ShinyText/ShinyText";
import NebulaPassword from "@components/NebulaInput/NebulaPassword";
import { createStyles } from 'antd-style';
import Loader from "@components/loaders/Loader";
import Loader2 from "@components/loaders/Loader2";
import Pyramid from "@components/loaders/Pyramid";
import RingGradient from "@components/loaders/RingGradient";
import Polygon from "@components/loaders/Polygon";

const LoginPage = () => {

    const [form] = Form.useForm();
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const { setUser } = useContext(AuthContext);

    const onFinish = async (values: IRegisterFormValues) => {
        setIsLoading(true)
        const res = await loginAPI(values.username, values.password)
        console.log(">>> check res: ", res);

        console.log(">>> check username", values.username);
        console.log(">>> check password", values.password);

        if (res.data) {
            message.success("Login successfully")
            setIsLoading(false)
            localStorage.setItem("access_token", res.data.access_token)
            setUser(res.data.user)
            navigate("/goal");
        }
        else {
            notification.error({
                message: "Error Login",
                // description: JSON.stringify(res.message)
            })
        }
        setIsLoading(false)
    }

    const handleSuccess = async (credentialResponse: any) => {
        const id_token = credentialResponse.credential;

        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/auth/google-login`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id_token })
            });

            const data = await res.json();
            if (res.ok) {
                console.log(">>> check data: ", data);
                localStorage.setItem('access_token', data.token);
                setUser(data.user);
                navigate("/");
            } else {
                notification.error({
                    message: "Login failed",
                    description: data.message || "Unknown error"
                });
            }
        } catch (err) {
            console.error("Google Login Error:", err);
        }
    };

    const useStyle = createStyles(({ prefixCls, css }) => ({
        linearGradientButton: css`
    &.${prefixCls}-btn-primary:not([disabled]):not(.${prefixCls}-btn-dangerous) {
      color: #fff;
      border: none;
      background: transparent !important;
      position: relative;
      overflow: hidden;

      > span {
        position: relative;
        z-index: 1;
      }

      &::before {
        content: '';
        background: linear-gradient(135deg, #6253e1, #04befe);
        position: absolute;
        inset: 0;
        opacity: 1;
        transition: opacity 0.3s;
        border-radius: inherit;
        z-index: 0;
      }

      &:hover::before {
        opacity: 0.8;
      }
    }
  `,
    }));

    const { styles } = useStyle();

    return (
        <ClickSpark
            sparkColor='#fff'
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={400}
        >
            <div>
                <Loader2 />
                <Polygon />
                <Row justify={"center"} align="middle"
                // style={{ minHeight: "100vh" }}
                >
                    <Col xs={24} sm={24} md={16} lg={8} style={{ padding: "0 10px" }}>
                        <fieldset className="login-card" >
                            {/* <legend style={{ padding: "0 8px" }} className="text-white">Login</legend> */}

                            <RingGradient />

                            <ShinyText
                                text="Login Now"
                                disabled={false}
                                speed={3}
                                className='h-10 text-3xl font-black text-center custom-class'
                            >
                            </ShinyText>


                            <Form
                                form={form}
                                layout="vertical"
                                onFinish={onFinish}
                                style={{ marginTop: "10px" }}
                            >

                                <Form.Item
                                    // label="FullName"
                                    name="username"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input your full name!'
                                        },
                                    ]}
                                >
                                    {/* <Input /> */}
                                    <NebulaInput placeholder="Full Name" />
                                </Form.Item>

                                <Form.Item
                                    // label="Password"
                                    name="password"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input your password!'
                                        },
                                    ]}
                                >
                                    {/* <Input.Password onKeyDown={(event) => {
                                    if (event.key === "Enter") {
                                        form.submit();
                                    }
                                }} /> */}
                                    <NebulaPassword
                                        placeholder="Password"
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter") {
                                                form.submit();
                                            }
                                        }}
                                    />
                                </Form.Item>

                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                    {/* <Button loading={isLoading} type="primary" onClick={() => form.submit()}>Login</Button> */}
                                    <ConfigProvider button={{ className: styles.linearGradientButton }}>
                                        <Button
                                            loading={isLoading}
                                            type="primary"
                                            onClick={() => form.submit()}
                                        >
                                            Login
                                        </Button>
                                    </ConfigProvider>
                                    <Link to="/" style={{ display: "flex", alignItems: "center" }}>Go to homepage
                                        <ArrowRightOutlined style={{ margin: "0 5px" }} />
                                    </Link>
                                </div>
                            </Form>
                            <Divider />

                            <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                                <span className="text-[#dddddd]">No account yet? </span>
                                <Link to="/register" style={{ marginLeft: 4 }}>Register here</Link>
                            </div>
                            <div style={{ marginTop: 20 }}>
                                <GoogleLogin
                                    onSuccess={handleSuccess}
                                    onError={() => console.log("Google Login Failed")}
                                />
                            </div>
                        </fieldset>
                    </Col>
                </Row>
            </div>
        </ClickSpark>
    );
}

export default LoginPage;