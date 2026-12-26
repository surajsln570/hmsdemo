"use client"

import { PermissionGuard } from "@/components/dashboard/permission-guard"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { mockInventory } from "@/lib/mock-data/pharmacist-dashboard"

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Inventory</h1>
        <p className="text-sm text-muted-foreground">Medicine stock levels</p>
      </div>
      <PermissionGuard moduleId="inventory">
        {() => (
          <Card>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Medicine</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Reorder Level</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockInventory.map((item) => {
                    const low = item.stock <= item.reorderLevel
                    return (
                      <TableRow key={item.id}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell>
                          {item.stock} {item.unit}
                        </TableCell>
                        <TableCell>
                          {item.reorderLevel} {item.unit}
                        </TableCell>
                        <TableCell>
                          <Badge variant={low ? "outline" : "default"}>
                            {low ? "Low Stock" : "In Stock"}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </PermissionGuard>
    </div>
  )
}

