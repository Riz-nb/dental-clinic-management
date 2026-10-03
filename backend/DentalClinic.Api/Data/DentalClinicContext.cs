using DentalClinic.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace DentalClinic.Api.Data;

public class DentalClinicContext : DbContext
{
    public DentalClinicContext(
        DbContextOptions<DentalClinicContext> options)
        : base(options)
    {
    }

    public DbSet<Patient> Patients { get; set; }
}