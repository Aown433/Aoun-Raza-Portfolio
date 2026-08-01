import {
  SiMysql,
  SiPython,
  SiFlask,
} from "react-icons/si";
import { FaFileExcel, FaGitAlt } from "react-icons/fa";
import { FiBarChart2, FiDatabase, FiCheckSquare, FiLayers, FiTrendingUp } from "react-icons/fi";

export const coreTools = [
  {
    name: "SQL",
    icon: FiDatabase,
    color: "#3B82F6",
    description: "Joins, window functions, CTEs, query optimization",
  },
  {
    name: "Power BI",
    icon: FiBarChart2,
    color: "#F2C811",
    description: "DAX, data modeling, interactive dashboards, Power Query",
  },
  {
    name: "Excel",
    icon: FaFileExcel,
    color: "#22D3EE",
    description: "PivotTables, Slicers, advanced formulas",
  },
  {
    name: "Python",
    icon: SiPython,
    color: "#3776AB",
    description: "Pandas, NumPy, data cleaning, error handling",
  },
];

export const analyticalSkills = [
  {
    name: "Data Modeling",
    icon: FiLayers,
    color: "#8B5CF6",
    description: "Designing relational schemas, star/snowflake models, KPI structures",
  },
  {
    name: "Data Validation",
    icon: FiCheckSquare,
    color: "#10B981",
    description: "Ensuring data accuracy, consistency checks, error detection",
  },
  {
    name: "Business Thinking",
    icon: FiTrendingUp,
    color: "#F59E0B",
    description: "Translating business questions into data problems and clear insights",
  },
];

export const dbAndTools = [
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
    description: "Schema design, stored procedures",
  },
  {
    name: "Flask",
    icon: SiFlask,
    color: "#8B5CF6",
    description: "Basic REST APIs",
  },
  {
    name: "Git & GitHub",
    icon: FaGitAlt,
    color: "#F05032",
    description: "Version control, project repos",
  },
];