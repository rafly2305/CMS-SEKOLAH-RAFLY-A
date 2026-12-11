export type Field=[name:string,type:'text'|'textarea'|'number'|'datetime-local'|'status'|'image'|'file',required?:boolean];
const T:Field=['title','text',true],N:Field=['name','text',true],S:Field=['slug','text'],St:Field=['status','status'],O:Field=['sort_order','number'],D:Field=['description','textarea'],I:Field=['image','image'];
export const modules:Record<string,Field[]>={
  news:[T,S,['category_id','number'],['excerpt','textarea'],['content','textarea',true],['cover_image','image'],['published_at','datetime-local'],St],
  news_categories:[N,S],
  pages:[T,S,['excerpt','textarea'],['content','textarea'],['seo_title','text'],['seo_description','textarea'],St],
  banners:[T,['subtitle','textarea'],['button_label','text'],['button_url','text'],I,O,St],
  announcements:[T,['content','textarea',true],['published_at','datetime-local'],St],
  events:[T,D,['start_at','datetime-local',true],['end_at','datetime-local'],['location','text'],St],
  teachers:[N,['nip','text'],['position','text'],['subject','text'],['bio','textarea'],['photo','image'],O,St],
  facilities:[N,S,['short_description','textarea'],D,['location','text'],['info','textarea'],['main_image','image'],O,St],
  facility_images:[['facility_id','number',true],['image','image',true],['alt_text','text'],O],
  extracurriculars:[N,S,['category','text'],D,['schedule','text'],['location','text'],['coach_name','text'],['registration_info','textarea'],['quota','number'],['is_active','number'],['main_image','image'],O,St],
  extracurricular_images:[['extracurricular_id','number',true],['image','image',true],['alt_text','text'],O],
  programs:[N,S,D,I,O,St],
  achievements:[T,['category','text'],['student_name','text'],['level','text'],['year','number'],D,I,St],
  gallery_albums:[T,S,D,['cover_image','image'],St],
  gallery_images:[['album_id','number',true],['image','image',true],['caption','text'],['alt_text','text'],O],
  testimonials:[N,['role','text'],['message','textarea',true],['photo','image'],O,St],
  documents:[T,D,['file_path','file',true],St],
  school_settings:[['school_name','text',true],['short_name','text'],['tagline','text'],['total_students','number',true],['founded_year','number'],['logo','image'],['hero_image','image'],['principal_name','text'],['principal_photo','image'],['principal_message','textarea'],['address','textarea'],['phone','text'],['email','text'],['service_hours','text'],['map_embed','textarea'],['instagram','text'],['facebook','text'],['youtube','text'],['whatsapp','text'],['vision','textarea'],['mission','textarea'],['history','textarea'],['profile','textarea'],['privacy','textarea'],['seo_title','text'],['seo_description','textarea'],['seo_keywords','text']]
};
export const superOnly=['school_settings'];
export const relations:Record<string,string>={category_id:'news_categories',album_id:'gallery_albums',facility_id:'facilities',extracurricular_id:'extracurriculars'};
