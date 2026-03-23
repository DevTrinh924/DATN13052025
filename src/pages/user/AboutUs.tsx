
import '../../assets/styles/user/aboutus.css'; // Import your CSS file for styling
import { useEffect } from "react";
import { Link } from "react-router-dom";

 const AboutUs =() => {
    useEffect(() => {
        import('../../assets/js/aboutus')
    }, []);

    return (
        <>
        
            <section className="breadcrumlh">
                <div className="container">
                    <div className="breadcrumlh-content">
                        <a href="/trangchu">Trang chủ</a>
                        <span className="breadcrumlh-separator">/</span>
                        <span className="breadcrumlh-current">Giới thiệu</span>
                    </div>
                </div>
            </section>
            {/* Hero Section */}
            <section className="about-hero">
                <div className="hero-content">
                    <h1>4 Dreams</h1>
                    <p>Khởi nguồn từ đam mê và sáng tạo của 4 sinh viên năm cuối</p>
                </div>
            </section>
            {/* Our Story */}
            <section className="about-content">
                <div className="container">
                    <div className="story-section">
                        <div className="story-image">
                            <img
                                src="https://images.unsplash.com/photo-1602173574767-37ac01994b2a"
                                alt="Nhóm 4 Dreams"
                            />
                        </div>
                        <div className="story-text">
                            <h2>Câu chuyện của chúng tôi</h2>
                            <p>
                                4 Dreams được thành lập năm 2025 bởi nhóm 4 sinh viên năm cuối với
                                niềm đam mê mãnh liệt về thiết kế trang sức. Xuất phát từ một dự án
                                học tập, chúng tôi đã phát triển thành một thương hiệu trang sức cao
                                cấp được nhiều khách hàng yêu thích.
                            </p>
                            <p>
                                Với phương châm "Biến giấc mơ thành hiện thực", mỗi sản phẩm của
                                chúng tôi đều được chế tác tỉ mỉ, mang đậm dấu ấn cá nhân và kể một
                                câu chuyện riêng.
                            </p>
                            <p>
                                Chúng tôi tin rằng mỗi món trang sức không chỉ là phụ kiện mà còn là
                                biểu tượng của tình cảm, kỷ niệm và cá tính riêng của mỗi người.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* Our Values */}
            <section className="values-section">
                <div className="container">
                    <div className="section-title">
                       
                        <h2>Giá trị cốt lõi</h2>
                        <p>Những nguyên tắc định hướng cho mọi hoạt động của chúng tôi</p>
                    </div>
                    <div className="values-grid">
                        <div className="value-card">
                            <div className="value-icon">
                                <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={30}
                                height={30}
                                fill="currentColor"
                                className="bi bi-gem"
                                viewBox="0 0 16 16"
                                >
                                <path d="M3.1.7a.5.5 0 0 1 .4-.2h9a.5.5 0 0 1 .4.2l2.976 3.974c.149.185.156.45.01.644L8.4 15.3a.5.5 0 0 1-.8 0L.1 5.3a.5.5 0 0 1 0-.6zm11.386 3.785-1.806-2.41-.776 2.413zm-3.633.004.961-2.989H4.186l.963 2.995zM5.47 5.495 8 13.366l2.532-7.876zm-1.371-.999-.78-2.422-1.818 2.425zM1.499 5.5l5.113 6.817-2.192-6.82zm7.889 6.817 5.123-6.83-2.928.002z" />
                                </svg>
                            </div>
                            <h3>Chất lượng vượt trội</h3>
                            <p>
                                Sử dụng nguyên liệu cao cấp, quy trình kiểm định nghiêm ngặt để mang
                                đến sản phẩm hoàn hảo nhất
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">
                               <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={30}
                                height={30}
                                fill="currentColor"
                                className="bi bi-lightbulb-fill"
                                viewBox="0 0 16 16"
                                >
                                <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13h-5a.5.5 0 0 1-.46-.302l-.761-1.77a2 2 0 0 0-.453-.618A5.98 5.98 0 0 1 2 6m3 8.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1-.5-.5" />
                                </svg>
                            </div>
                            <h3>Sáng tạo không ngừng</h3>
                            <p>
                                Luôn đổi mới thiết kế, cập nhật xu hướng để làm hài lòng những khách
                                hàng khó tính nhất
                            </p>
                        </div>
                        <div className="value-card">
                            <div className="value-icon">
                               <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={30}
                                height={30}
                                fill="currentColor"
                                className="bi bi-emoji-kiss-fill"
                                viewBox="0 0 16 16"
                                >
                                <path
                                    fillRule="evenodd"
                                    d="M16 8a8 8 0 1 0-2.697 5.99c-.972-.665-1.632-1.356-1.99-2.062-.388-.766-.419-1.561-.075-2.23.496-.97 1.73-1.466 2.762-1.05.65-.262 1.38-.162 1.957.19Q16 8.425 16 8M7 6.5C7 7.328 6.552 8 6 8s-1-.672-1-1.5S5.448 5 6 5s1 .672 1 1.5m1.512 3.647c-.347.08-.737.198-1.107.319a.5.5 0 1 1-.31-.95c.38-.125.802-.254 1.192-.343.37-.086.78-.153 1.103-.108.16.022.394.085.561.286.188.226.187.497.131.705a1.9 1.9 0 0 1-.31.593q-.115.16-.275.343.16.186.276.347c.142.197.256.397.31.595.055.208.056.479-.132.706-.168.2-.404.262-.563.284-.323.043-.733-.027-1.102-.113a15 15 0 0 1-1.191-.345.5.5 0 1 1 .31-.95c.371.12.761.24 1.109.321q.264.062.446.084a6 6 0 0 0-.502-.584.5.5 0 0 1 .002-.695 5.5 5.5 0 0 0 .5-.577 5 5 0 0 0-.448.082m.766-.086-.006-.002zm.002 1.867-.005.001.006-.002Zm.157-4.685a.5.5 0 0 1-.874-.486A1.93 1.93 0 0 1 10.25 5.75c.73 0 1.356.412 1.687 1.007a.5.5 0 1 1-.874.486.93.93 0 0 0-.813-.493.93.93 0 0 0-.813.493M14 9.828c1.11-1.14 3.884.856 0 3.422-3.884-2.566-1.11-4.562 0-3.421Z"
                                />
                                </svg>
                            </div>
                            <h3>Tận tâm phục vụ</h3>
                            <p>
                                Mỗi khách hàng là một người bạn, chúng tôi lắng nghe và thấu hiểu
                                nhu cầu của bạn
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* Why Choose Us */}
            <section className="why-choose-us">
                <div className="container">
                    <div className="section-title">
                        <h2>Tại sao chọn 4 Dreams?</h2>
                        <p>Những lý do khiến khách hàng tin tưởng và yêu thích chúng tôi</p>
                    </div>
                    <div className="features-list">
                        <div className="feature-item">
                            <div className="feature-icon">
                               <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={30}
                                height={30}
                                fill="currentColor"
                                className="bi bi-brush-fill"
                                viewBox="0 0 16 16"
                                >
                                <path d="M15.825.12a.5.5 0 0 1 .132.584c-1.53 3.43-4.743 8.17-7.095 10.64a6.1 6.1 0 0 1-2.373 1.534c-.018.227-.06.538-.16.868-.201.659-.667 1.479-1.708 1.74a8.1 8.1 0 0 1-3.078.132 4 4 0 0 1-.562-.135 1.4 1.4 0 0 1-.466-.247.7.7 0 0 1-.204-.288.62.62 0 0 1 .004-.443c.095-.245.316-.38.461-.452.394-.197.625-.453.867-.826.095-.144.184-.297.287-.472l.117-.198c.151-.255.326-.54.546-.848.528-.739 1.201-.925 1.746-.896q.19.012.348.048c.062-.172.142-.38.238-.608.261-.619.658-1.419 1.187-2.069 2.176-2.67 6.18-6.206 9.117-8.104a.5.5 0 0 1 .596.04" />
                                </svg>

                            </div>
                            <div className="feature-text">
                                <h3>Thiết kế độc bản</h3>
                                <p>
                                    Mỗi sản phẩm là một tác phẩm nghệ thuật mang dấu ấn riêng, được
                                    thiết kế tỉ mỉ từng chi tiết.
                                </p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                                <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={30}
                                height={30}
                                fill="currentColor"
                                className="bi bi-award-fill"
                                viewBox="0 0 16 16"
                                >
                                <path d="m8 0 1.669.864 1.858.282.842 1.68 1.337 1.32L13.4 6l.306 1.854-1.337 1.32-.842 1.68-1.858.282L8 12l-1.669-.864-1.858-.282-.842-1.68-1.337-1.32L2.6 6l-.306-1.854 1.337-1.32.842-1.68L6.331.864z" />
                                <path d="M4 11.794V16l4-1 4 1v-4.206l-2.018.306L8 13.126 6.018 12.1z" />
                                </svg>

                            </div>
                            <div className="feature-text">
                                <h3>Cam kết chất lượng</h3>
                                <p>
                                    100% sản phẩm được kiểm định nghiêm ngặt trước khi giao đến tay
                                    khách hàng, đảm bảo độ tinh xảo và bền đẹp.
                                </p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                            <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={30}
                                    height={30}
                                    fill="currentColor"
                                    className="bi bi-alt"
                                    viewBox="0 0 16 16"
                                    >
                                    <path d="M1 13.5a.5.5 0 0 0 .5.5h3.797a.5.5 0 0 0 .439-.26L11 3h3.5a.5.5 0 0 0 0-1h-3.797a.5.5 0 0 0-.439.26L5 13H1.5a.5.5 0 0 0-.5.5m10 0a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 0-.5.5" />
                                    </svg>
                            </div>
                            <div className="feature-text">
                                <h3>Bảo hành trọn đời</h3>
                                <p>
                                    Chính sách bảo hành, bảo trì sản phẩm lâu dài, luôn sẵn sàng hỗ
                                    trợ khách hàng mọi lúc.
                                </p>
                            </div>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">
                                <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={30}
                                height={30}
                                fill="currentColor"
                                className="bi bi-headset"
                                viewBox="0 0 16 16"
                                >
                                <path d="M8 1a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a6 6 0 1 1 12 0v6a2.5 2.5 0 0 1-2.5 2.5H9.366a1 1 0 0 1-.866.5h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 .866.5H11.5A1.5 1.5 0 0 0 13 12h-1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1V6a5 5 0 0 0-5-5" />
                                </svg>
                            </div>
                            <div className="feature-text">
                                <h3>Tư vấn chuyên nghiệp</h3>
                                <p>
                                    Đội ngũ tư vấn am hiểu về trang sức, giúp bạn chọn được sản phẩm
                                    phù hợp với phong cách và ngân sách.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Our Team */}
            <section className="team-section">
                <div className="container">
                    <div className="section-title">
                        <h2>Đội ngũ của chúng tôi</h2>
                        <p>4 sinh viên năm cuối với niềm đam mê trang sức</p>
                    </div>
                    <div className="team-grid">
                        <div className="team-member">
                            <div className="member-image">
                                <img
                                    src="src/assets/images/ha.png"
                                    alt="Lê Thi Hà"
                                />
                            </div>
                            <div className="member-info">
                                <h3>Lê Thi Hà</h3>
                                <p>CEO & Nhà thiết kế chính</p>
                                <p>
                                    Chuyên ngành Thiết kế Đồ họa, đam mê nghệ thuật và có con mắt thẩm
                                    mỹ tinh tế.
                                </p>
                            </div>
                        </div>
                        <div className="team-member">
                            <div className="member-image">
                                <img
                                    src="src/assets/images/thanh.png"
                                    alt="Trần Văn Minh"
                                />
                            </div>
                            <div className="member-info">
                                <h3>A Thanh</h3>
                                <p>Giám đốc Kinh doanh</p>
                                <p>
                                    Chuyên ngành Quản trị Kinh doanh, có khả năng phân tích thị trường
                                    và chiến lược phát triển.
                                </p>
                               
                            </div>
                        </div>
                        <div className="team-member">
                            <div className="member-image">
                                <img
                                    src="src/assets/images/duyen.png"
                                    alt="Ngô Thuỳ Duyên"
                                />
                            </div>
                            <div className="member-info">
                                <h3>Ngô Thuỳ Duyên</h3>
                                <p>Giám đốc Sản xuất</p>
                                <p>
                                    Chuyên ngành Kỹ thuật Vật liệu, am hiểu về các loại đá quý và kim
                                    loại quý.
                                </p>
                               
                            </div>
                        </div>
                        <div className="team-member">
                            <div className="member-image">
                                <img
                                    src="src/assets/images/khanh.png"
                                    alt="Trinh Minh Khánh"
                                />
                            </div>
                            <div className="member-info">
                                <h3>Trinh Minh Khánh</h3>
                                <p>Giám đốc Công nghệ</p>
                                <p>
                                    Chuyên ngành Công nghệ Thông tin, phụ trách phát triển website và
                                    hệ thống quản lý.
                                </p>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>
           
        </>


    );
}
export default AboutUs; 