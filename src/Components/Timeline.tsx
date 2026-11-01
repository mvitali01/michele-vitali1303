import React from "react";
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
const Timeline =()=>{

   
    return(
        <>
            <div className="box" id="experience">
                <h1>La mia esperienza</h1>
            </div>
            <VerticalTimeline lineColor={"aqua"}>
                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={{ background: 'rgb(0,0,0,0.8)', color: '#fff' }}
                    contentArrowStyle={{ borderRight: '7px solid  #00FFF0' }}
                    date="In corso"
                    dateClassName="timeline-date"
                    iconStyle={{ background: 'rgb(33, 150, 243)', color: '#00FFF0',overflow: 'hidden' }}
                    icon={<img src="/images/logoUnisalento.png" className="timeline-logo"/>}
                    > 
                        <h3 className="vertical-timeline-element-title">Studente di Laurea Magistrale Ingegneria Informatica</h3>
                        <h4 className="vertical-timeline-element-subtitle">Università del Salento</h4>           
                </VerticalTimelineElement>
                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={{ background: 'rgb(0,0,0,0.8)', color: '#fff' }}
                    contentArrowStyle={{ borderRight: '7px solid  #00FFF0' }}
                    date="06/2025 - 11/2025"
                    dateClassName="timeline-date"
                    iconStyle={{ background: 'rgb(33, 150, 243)', color: '#00FFF0',overflow: 'hidden' }}
                    icon={<img src="/images/logoUnisalento.png" className="timeline-logo"/>}
                    >
                        <h3 className="vertical-timeline-element-title">Borsista di Ricerca</h3>
                        <h4 className="vertical-timeline-element-subtitle">Università del Salento</h4>         
                </VerticalTimelineElement>
                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={{ background: 'rgb(0,0,0,0.8)', color: '#fff' }}
                    contentArrowStyle={{ borderRight: '7px solid  #00FFF0' }}
                    date="03/2025"
                    dateClassName="timeline-date"
                    iconStyle={{ background: 'rgb(33, 150, 243)', color: '#00FFF0',overflow: 'hidden' }}
                    icon={<img src="/images/logoUnisalento.png" className="timeline-logo"/>}
                    > 
                        <h3 className="vertical-timeline-element-title">Laurea in Ingegneria dell'Informazione</h3>
                        <h4 className="vertical-timeline-element-subtitle">Università del Salento</h4>
                              
                </VerticalTimelineElement>
                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={{ background: 'rgb(0,0,0,0.8)', color: '#fff' }}
                    contentArrowStyle={{ borderRight: '7px solid  #00FFF0' }}
                    date="09/2018 &  02/2019"
                    dateClassName="timeline-date"
                    iconStyle={{ background: 'rgb(33, 150, 243)', color: '#00FFF0', overflow: 'hidden' }}
                    icon={<img src="/images/linkslogo.png" className="timeline-logo"/>}
                    > 
                        <h3 className="vertical-timeline-element-title">PCTO Links Managemennt And Tecnology</h3>
                        <h4 className="vertical-timeline-element-subtitle">Lecce(LE)</h4>
                              
                </VerticalTimelineElement>
                <VerticalTimelineElement
                    className="vertical-timeline-element--work"
                    contentStyle={{ background: 'rgb(0,0,0,0.8)', color: '#fff' }}
                    contentArrowStyle={{ borderRight: '7px solid  #00FFF0' }}
                    date="09/2015 - 06/2020"
                    dateClassName="timeline-date"
                    iconStyle={{ background: 'rgb(33, 150, 243)', color: '#00FFF0', overflow: 'hidden' }}
                    icon={<img src="/images/logoSalvemini.jpeg" className="timeline-logo"/>}
                    > 
                        <h3 className="vertical-timeline-element-title">IISS Gaetano Salvemini</h3>
                        <h4 className="vertical-timeline-element-subtitle">Alessano(LE)</h4>
                              
                </VerticalTimelineElement>
        </VerticalTimeline>
        </>
    )    
}
export default Timeline;