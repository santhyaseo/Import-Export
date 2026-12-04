import { sequelize } from '../../config/sqlDb.js';
import { CategorySQL } from './Category.js';
import { ProductSQL } from './Product.js';
import { BlogSQL } from './Blog.js';
import { LeadSQL } from './Lead.js';
import { HomeSectionSQL } from './HomeSection.js';
import { SchemaSettingSQL } from './SchemaSetting.js';
import { UserSQL } from './User.js';
import { CertificationSQL } from './Certification.js';
import { CtaBannerSQL } from './CtaBanner.js';

export {
  sequelize,
  CategorySQL,
  ProductSQL,
  BlogSQL,
  LeadSQL,
  HomeSectionSQL,
  SchemaSettingSQL,
  UserSQL,
  CertificationSQL,
  CtaBannerSQL,
};
