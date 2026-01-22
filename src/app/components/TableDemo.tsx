import { Card } from "@/app/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import { Badge } from "@/app/components/ui/badge";

interface TableDemoProps {
  isRTL: boolean;
}

export function TableDemo({ isRTL }: TableDemoProps) {
  const data = [
    {
      id: 1,
      name: isRTL ? "محمد أحمد" : "John Doe",
      email: "john@example.com",
      role: isRTL ? "مدير" : "Admin",
      status: isRTL ? "نشط" : "Active",
    },
    {
      id: 2,
      name: isRTL ? "فاطمة علي" : "Jane Smith",
      email: "jane@example.com",
      role: isRTL ? "محرر" : "Editor",
      status: isRTL ? "نشط" : "Active",
    },
    {
      id: 3,
      name: isRTL ? "عمر خالد" : "Bob Johnson",
      email: "bob@example.com",
      role: isRTL ? "مشاهد" : "Viewer",
      status: isRTL ? "غير نشط" : "Inactive",
    },
  ];

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold mb-4">
        {isRTL ? "إدارة المستخدمين" : "User Management"}
      </h2>

      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{isRTL ? "الاسم" : "Name"}</TableHead>
              <TableHead>{isRTL ? "البريد الإلكتروني" : "Email"}</TableHead>
              <TableHead>{isRTL ? "الدور" : "Role"}</TableHead>
              <TableHead>{isRTL ? "الحالة" : "Status"}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      user.status === "نشط" || user.status === "Active"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {user.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
