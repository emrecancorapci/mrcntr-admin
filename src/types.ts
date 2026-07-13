export type TagTypeEnum = "Language" | "Tech" | "Tool" | "Os" | "Feature";

export interface AuthResponse {
  token: string;
}

export interface Blogpost {
  id: number;
  title: string;
  slug: string;
  author_uuid: string; // format: uuid
  is_visible: boolean;
  published_at: string; // format: date-time
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  category_slug: string | null;
  content: string | null;
  deleted_at?: string | null; // format: date-time
}

export interface CategoryResponse {
  slug: string;
  title: string;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
}

export interface Comment {
  id: number;
  author_uuid: string; // format: uuid
  content: string;
  blogpost_id: number;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  deleted_at?: string | null; // format: date-time
  parent_comment_id?: number | null;
}

export interface ErrorResponse {
  codes: string[];
  errors: string[];
}

export interface ExperienceInsertBody {
  title: string;
  company_name: string;
  description: string;
  location: string;
  start_date: string; // format: date
  is_active: boolean;
  end_date?: string | null; // format: date
  tags?: number[] | null;
}

export interface Tag {
  id: number;
  slug: string;
  title: string;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  color?: string | null;
  deleted_at?: string | null; // format: date-time
  icon?: string | null;
  parent_id?: number | null;
  proficiency?: number | null;
  tag_type?: TagTypeEnum | null;
}

export interface ExperienceResponse {
  id: number;
  title: string;
  company_name: string;
  description: string;
  location: string;
  start_date: string; // format: date
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  tags: Tag[];
  end_date?: string | null; // format: date
}

export interface ExperienceTag {
  experience_id: number;
  tag_id: number;
  sort_order?: number | null;
}

export interface ExperienceUpdateBody {
  company_name?: string | null;
  description?: string | null;
  end_date?: string | null; // format: date
  is_active?: boolean | null;
  location?: string | null;
  start_date?: string | null; // format: date
  tags?: number[] | null;
  title?: string | null;
}

export interface InsertManyExperienceTagsItem {
  tag_id: number;
  sort?: number | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface NewBlogpost {
  title: string;
  slug: string;
  author_uuid: string; // format: uuid
  is_visible: boolean;
  content?: string | null;
}

export interface NewCategory {
  slug: string;
  title: string;
}

export interface NewComment {
  author_uuid: string; // format: uuid
  content: string;
  blogpost_id: number;
  parent_comment_id?: number | null;
}

export interface NewProjectAiUsage {
  title: string;
  val: number;
  description?: string | null;
}

export interface NewProjectBlock {
  sort_order: number;
  title: string;
  content: string;
  project_id: number;
  is_active: boolean;
}

export interface NewProjectBlockRequest {
  title: string;
  content: string;
  sort_order: number;
  is_active: boolean;
}

export interface NewProjectLink {
  sort_order: number;
  title: string;
  link: string;
  project_id: number;
}

export interface NewProjectLinkRequest {
  sort_order: number;
  title: string;
  link: string;
}

export interface NewProjectRequest {
  title: string;
  project_description: string;
  content: string;
  year_created_at: number;
  is_visible: boolean;
  is_featured: boolean;
  project_blocks: NewProjectBlockRequest[];
  project_links: NewProjectLinkRequest[];
  tags: number[];
  latest_version?: string | null;
  project_ai_usage_id?: number | null;
  project_status_id?: number | null;
  project_type_id?: number | null;
  published_at?: string | null; // format: date-time
}

export interface NewProjectStatus {
  title: string;
  sort_value?: number | null;
}

export interface NewProjectType {
  title: string;
  sort_order: number;
}

export interface NewTag {
  slug: string;
  title: string;
  color?: string | null;
  icon?: string | null;
  parent_id?: number | null;
  proficiency?: number | null;
  tag_type?: TagTypeEnum | null;
}

export interface NewUserBody {
  email: string;
  password: string;
  first_name?: string | null;
  image_url?: string | null;
  last_name?: string | null;
  summary?: string | null;
}

export interface ProjectAiUsage {
  id: number;
  title: string;
  val: number;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  deleted_at?: string | null; // format: date-time
  description?: string | null;
}

export interface ProjectBlock {
  id: number;
  sort_order: number;
  title: string;
  content: string;
  is_active: boolean;
  project_id: number;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  deleted_at?: string | null; // format: date-time
}

export interface ProjectLink {
  id: number;
  sort_order: number;
  title: string;
  link: string;
  project_id: number;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  deleted_at?: string | null; // format: date-time
}

export interface ProjectStatus {
  id: number;
  title: string;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  deleted_at?: string | null; // format: date-time
  sort_value?: number | null;
}

export interface ProjectType {
  id: number;
  title: string;
  sort_order: number;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  deleted_at?: string | null; // format: date-time
}

export interface ProjectResponse {
  id: number;
  title: string;
  project_description: string;
  content: string;
  year_created_at: number;
  is_visible: boolean;
  is_featured: boolean;
  project_blocks: ProjectBlock[];
  project_links: ProjectLink[];
  tags: Tag[];
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  latest_version?: string | null;
  project_ai_usage?: ProjectAiUsage | null;
  project_ai_usage_id?: number | null;
  project_status?: ProjectStatus | null;
  project_status_id?: number | null;
  project_type?: ProjectType | null;
  project_type_id?: number | null;
  published_at?: string | null; // format: date-time
}

export interface ProjectTag {
  project_id: number;
  tag_id: number;
  is_featured: boolean;
  sort_order: number;
}

export interface TagInsertItem {
  tag_id: number;
  is_featured?: boolean | null;
}

export interface TagResponse {
  id: number;
  slug: string;
  title: string;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  color?: string | null;
  icon?: string | null;
  parent_id?: number | null;
  proficiency?: number | null;
  tag_type?: TagTypeEnum | null;
}

export interface UpdateBlogpost {
  content?: string | null;
  is_visible?: boolean | null;
  slug?: string | null;
  title?: string | null;
}

export interface UpdateCategoryRequest {
  slug?: string | null;
  title?: string | null;
}

export interface UpdateComment {
  content: string;
}

export interface UpdateProject {
  content?: string | null;
  is_featured?: boolean | null;
  is_visible?: boolean | null;
  latest_version?: string | null;
  project_ai_usage_id?: number | null;
  project_description?: string | null;
  project_status_id?: number | null;
  project_type_id?: number | null;
  published_at?: string | null; // format: date-time
  title?: string | null;
  year_created_at?: number | null;
}

export interface UpdateProjectAiUsage {
  updated_at: string; // format: date-time
  deleted_at?: string | null; // format: date-time
  description?: string | null;
  title?: string | null;
  val?: number | null;
}

export interface UpdateProjectBlock {
  content?: string | null;
  is_active?: boolean | null;
  sort_order?: number | null;
  title?: string | null;
}

export interface UpdateProjectLink {
  updated_at: string; // format: date-time
  link?: string | null;
  sort_order?: number | null;
  title?: string | null;
}

export interface UpdateProjectStatus {
  sort_value?: number | null;
  title?: string | null;
}

export interface UpdateProjectType {
  sort_order?: number | null;
  title?: string | null;
}

export interface UpdateTag {
  color?: string | null;
  icon?: string | null;
  parent_id?: number | null;
  proficiency?: number | null;
  slug?: string | null;
  tag_type?: TagTypeEnum | null;
  title?: string | null;
}

export interface UpdateUserBody {
  deleted_at?: string | null; // format: date-time
  email?: string | null;
  first_name?: string | null;
  image_url?: string | null;
  last_name?: string | null;
  password?: string | null;
  summary?: string | null;
}

export interface UserResponse {
  uuid: string; // format: uuid
  email: string;
  created_at: string; // format: date-time
  updated_at: string; // format: date-time
  role?: string | null;
}