using DentalClinic.Api.Models;
using Microsoft.AspNetCore.Mvc;

namespace DentalClinic.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PatientsController : ControllerBase
{
    private static readonly List<Patient> Patients = new()
    {
        new Patient
        {
            Id = 1,
            FirstName = "Sara",
            LastName = "Wilson",
            DateOfBirth = new DateOnly(1995, 4, 12),
            PhoneNumber = "555-0101"
        },
        new Patient
        {
            Id = 2,
            FirstName = "Daniel",
            LastName = "Brown",
            DateOfBirth = new DateOnly(1988, 11, 3),
            PhoneNumber = "555-0102"
        }
    };

    [HttpGet]
    public ActionResult<IEnumerable<Patient>> GetAll()
    {
        return Ok(Patients);
    }
}