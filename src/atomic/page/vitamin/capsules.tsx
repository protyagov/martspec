import * as React from "react";
import _ from "@/i18n/locale";
import { Footer } from "@/atomic/organism/footer";
import NavigationBar from "@/atomic/organism/navbar";
import ImageI18N from "@/atomic/atom/img-i18n";
import CallToAction from "@/atomic/organism/call-to-action-new";
import IconTitleTextList from "@/atomic/organism/icon-title-text-list";
import { IconTitleText } from "@/atomic/molecule/icon-title-text-elem";
import Header from "@/atomic/organism/header";
import BulletList from "@/atomic/molecule/bullet-list";
import CardImage from "@/atomic/molecule/card-image";
import CardTitleTextImage from "@/atomic/molecule/card-title-text-image";
import CardTitleText from "@/atomic/molecule/card-title-text";
import CardTitleSubtitle, { CardTitleSubtitleProps } from "@/atomic/molecule/card-title-subtitle";
import Review from "@/atomic/prototype/review";
import CardVitamin, * as VitaminCard from "@/atomic/molecule/card-vitamin";
import Accordion, * as VitaminAccordion from "@/atomic/molecule/accordion";
import { getAppId } from "@/service/AppleService";
//import ScrollButton from "@/atomic/page/atom/scroll-button";
import { Breadcrumb } from "@/atomic/organism/breadcrumb";
import { useBreadcrumbs } from "@/hooks/useBreadcrumbs";
import Table, { TableData } from "@/atomic/molecule/table";
import CardTitleTextButton from "@/atomic/molecule/card-title-text-button";
import CardTitleTextImageCustom from "@/atomic/molecule/card-title-text-image-custom";
import ButtonApple from "@/atomic/atom/button-apple";

type AdviceCard = { id: string; color: string; iconColor: string; items: string[] };

const adviceCards: AdviceCard[] = [
    { id: "LABELS", color: "#fff1e8", iconColor: "#f4864a", items: ["ITEM1", "ITEM2", "ITEM3", "ITEM4"] },
    { id: "BRANDS", color: "#e9f1ff", iconColor: "#5c9af7", items: ["ITEM1", "ITEM2"] },
    { id: "ALTERNATIVES", color: "#e7f6db", iconColor: "#79be58", items: ["ITEM1"] },
    { id: "QUESTIONS", color: "#f6e6f6", iconColor: "#dc73d4", items: ["ITEM1", "ITEM2"] },
];

function AdviceAccordion({ card }: { card: AdviceCard }) {
    return (
        <div className="capsules-advice-item">
            <Accordion
                title={_("CAPSULES.ARTICLE.ADVICE." + card.id + ".TITLE")}
                bgColor={card.color}
                expandIconColor={card.iconColor}
                bgImg={{ src: "/img/page/vitamin/vitamin-list-header-minerals-bg.svg", width: 144, height: 130 }}
                defaultExpanded={true}
            >
                <div className="capsules-advice-content " style={{backgroundColor: card.color }}>
                    <p>{_("CAPSULES.ARTICLE.ADVICE." + card.id + ".INTRO")}</p>
                    <ul>
                        {card.items.map((item) => (
                            <li key={item}>
                                <strong>{_("CAPSULES.ARTICLE.ADVICE." + card.id + "." + item + ".TITLE")}</strong>
                                <span>{_("CAPSULES.ARTICLE.ADVICE." + card.id + "." + item + ".TEXT")}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Accordion>
        </div>
    );
}

export default function Capsules() {
    const items = useBreadcrumbs();
    const appId = getAppId();
    const FIRST_COL = [
    "Source",
    "Dissolving_speed",
    "Suitability",
    "Concerns"
    ];

    const tableData: TableData = {
        caption: _("CAPSULES.CAPSULES.CAPTION"), //SEO описание
        headers: [
            _("CAPSULES.CAPSULES.EMPTY"),
            _("CAPSULES.CAPSULES.HEAD1"),
            _("CAPSULES.CAPSULES.HEAD2")
        ],
        rows: FIRST_COL.map((colname, idx) => {
            const gelatin = _("CAPSULES.CAPSULES.TEXT.GELATIN")[idx];
            const vegan = _("CAPSULES.CAPSULES.TEXT.VEGAN")[idx];
            
            return [
                _("CAPSULES.CAPSULES.FIRST_COL." + colname),
                gelatin ? `${_("CAPSULES.CAPSULES.TEXT.GELATIN." + [idx])}` : " ",
                vegan ? `${_("CAPSULES.CAPSULES.TEXT.VEGAN." + [idx])}` : " "
            ];
        })
    };
    return (
        <>
            <NavigationBar />

            <div className="vitamin capsules-page">
                <div className="row">
                    <Breadcrumb items={items} />
                </div>
                <section className="mt-0">
                    <div>
                        <div className="row align-items-center">
                            <div className="col-12 col-lg-6">
                                <h1>{_("CAPSULES.HEAD")}</h1>
                                <p>{_("CAPSULES.DESC")}</p>
                            </div>

                            <div className="col-12 col-lg-6 mx-0">
                                <ImageI18N
                                src="/img/page/vitamin/capsules_header.avif"
                                w={425}
                                h={314}
                                cls="ms-base-image mx-0"
                                alt={_("CAPSULES.ALT")}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="row">
                        <h1>{_("CAPSULES.HEAD2")}</h1>
                        <p>{_("CAPSULES.DESC2")}</p>
                    </div>

                    <div className="row mb-2">
                        <div className="col-12 pe-2 m-0">
                            <Table 
                                data={tableData} 
                                transformMobile={true} 
                                headerBgColor="#F5EFFF"
                                firstColumnBgColor="#F9F5FF" 
                            />
                        </div>
                    </div>
                    <div className="row">
                        <div>
                            <CardTitleTextImageCustom
                            cardHeight="8rem"
                            title={_("CAPSULES.HEAD4")}
                            text={_("CAPSULES.DESC4")}
                            imgSrc="/img/page/vitamin/pill.avif"
                            imgPosition="right-bottom"
                            imgH="8.2rem"
                            responsive={true}
                            imgMobileH="10.5rem"
                            shadow={false}
                            bgColor="#F9F5FF"
                            primaryColor="#F9F5FF"
                            />
                        </div>
                    </div>
                </section>

                <section>
                    <div className="row mb-1">
                        <h1>{_("CAPSULES.HEAD3")}</h1>
                        <p>{_("CAPSULES.DESC3")}</p>
                    </div>
                    <div>
                        <div className="row">
                            <div className="col-12 col-md-6 py-3">
                                <CardTitleTextImageCustom
                                cardHeight="14rem"
                                title={_("CAPSULES.CARDS.HEAD")}
                                text={_("CAPSULES.CARDS.DESC")}
                                imgSrc="/img/page/vitamin/card1.avif"
                                imgPosition="right-bottom"
                                imgH="17rem"
                                responsive={true}
                                shadow={true}
                                bgColor="#FFFFFF"
                                primaryColor="#7B62FE"
                                />
                            </div>

                            <div className="col-12 col-md-6 py-3">
                                <CardTitleTextImageCustom
                                cardHeight="14rem"
                                title={_("CAPSULES.CARDS.HEAD2")}
                                text={_("CAPSULES.CARDS.DESC2")}
                                imgSrc="/img/page/vitamin/card2.avif"
                                imgPosition="right-bottom"
                                imgH="17rem"
                                responsive={true}
                                shadow={true}
                                bgColor="#FFFFFF"
                                primaryColor="#7B62FE"
                                />
                            </div>

                            <div className="col-12 col-md-6 py-3">
                                <CardTitleTextImageCustom
                                cardHeight="14rem"
                                title={_("CAPSULES.CARDS.HEAD3")}
                                text={_("CAPSULES.CARDS.DESC3")}
                                imgSrc="/img/page/vitamin/card3.avif"
                                imgPosition="right-bottom"
                                imgH="17rem"
                                responsive={true}
                                shadow={true}
                                bgColor="#FFFFFF"
                                primaryColor="#7B62FE"
                                />
                            </div>

                            <div className="col-12 col-md-6 py-3">
                                <CardTitleTextImageCustom
                                cardHeight="14rem"
                                title={_("CAPSULES.CARDS.HEAD4")}
                                text={_("CAPSULES.CARDS.DESC4")}
                                imgSrc="/img/page/vitamin/card4.avif"
                                imgPosition="right-bottom"
                                imgH="17rem"
                                responsive={true}
                                shadow={true}
                                bgColor="#FFFFFF"
                                primaryColor="#7B62FE"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="capsules-hero mt-0">
                    <div className="row align-items-center g-4">
                        <div className="col-12 col-lg-5 order-lg-1">
                            {<ImageI18N src="/img/page/vitamin/capsules-man.avif" w={520} h={430} cls="capsules-hero-image"/>}
                        </div>
                        <div className="col-12 col-lg-7 order-lg-2">
                            <h1>{_("CAPSULES.ARTICLE.MYTH.TITLE")}</h1>
                            <p>{_("CAPSULES.ARTICLE.MYTH.INTRO")}</p>
                            <div className="capsules-fact mt-3"><span aria-hidden="true"></span><p>{_("CAPSULES.ARTICLE.MYTH.HYPROMELLOSE")}</p></div>
                            <div className="capsules-fact mt-4"><span aria-hidden="true"></span><p>{_("CAPSULES.ARTICLE.MYTH.SILICON_DIOXIDE")}</p></div>
                        </div>
                    </div>
                </section>

                <section className="capsules-advice">
                    <div className="row mt-1 mb-0">
                        <h2 className="row mt-5 px-2 mb-0">{_("CAPSULES.ARTICLE.ADVICE.TITLE")}</h2>
                    </div>
                    {adviceCards.map((card) => (
                        <section key={`capsules-advice-${card.id}`} className="row mt-2 mb-0">
                            <div className="col-12 d-flex flex-column">
                                <AdviceAccordion card={card} />
                            </div>
                        </section>
                    ))}
                </section>

                <section className="mt-1">
                    <div className="row">
                        <div>
                            <CardTitleTextImageCustom
                            cardHeight="8rem"
                            title={_("CAPSULES.ARTICLE.HEAD5")}
                            text={_("CAPSULES.ARTICLE.DESC5")}
                            imgSrc="/img/page/vitamin/pill.avif"
                            imgPosition="right-bottom"
                            imgH="8.2rem"
                            responsive={true}
                            imgMobileH="13.8rem"
                            shadow={false}
                            bgColor="#F9F5FF"
                            primaryColor="#F9F5FF"
                            />
                        </div>
                    </div>
                </section>

                <section className="capsules-outro-cta">
                    <div className="row align-items-center">
                        <div className="col-12 col-lg-5 capsules-outro-copy">
                            <h2>{_("CAPSULES.ARTICLE.OUTRO_TITLE")}</h2>
                            <p>{_("CAPSULES.ARTICLE.OUTRO")}</p>
                            <p className="capsules-outro-caption">{_("CAPSULES.ARTICLE.OUTRO_CAPTION")}</p>
                            <ButtonApple appId={appId} appDownloadTitle={_("CAPSULES.ARTICLE.OUTRO_APPLE_ALT")} />
                        </div>
                        <div className="col-12 col-lg-7 capsules-outro-art">
                            <img
                                src="/img/page/vitamin/capsules-end.avif"
                                className="capsules-outro-image"
                                width={600}
                                height={420}
                            />
                        </div>
                    </div>
                </section>

            </div>

            <Footer />
            {/*<ScrollButton color="#FEB215" />*/}
        </>
    );

}