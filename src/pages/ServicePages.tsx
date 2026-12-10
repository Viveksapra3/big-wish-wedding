import ServicePageTemplate from '../components/ServicePageTemplate';
import { servicesData } from '../config/servicesData';

export function Weddings() {
  return <ServicePageTemplate service={servicesData[0]} />;
}
export function WeddingPhotography() {
  return <ServicePageTemplate service={servicesData[1]} />;
}
export function WeddingFilms() {
  return <ServicePageTemplate service={servicesData[2]} />;
}
export function CandidPhotography() {
  return <ServicePageTemplate service={servicesData[3]} />;
}
export function PreWedding() {
  return <ServicePageTemplate service={servicesData[4]} />;
}
export function ModelFashion() {
  return <ServicePageTemplate service={servicesData[5]} />;
}
export function Maternity() {
  return <ServicePageTemplate service={servicesData[6]} />;
}
export function Celebrations() {
  return <ServicePageTemplate service={servicesData[7]} />;
}
export function AlbumsFrames() {
  return <ServicePageTemplate service={servicesData[8]} />;
}
